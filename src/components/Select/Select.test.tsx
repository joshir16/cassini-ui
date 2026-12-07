import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Select, type SelectRootProps } from "./Select";

function renderSelect(props: Partial<SelectRootProps> = {}) {
  return render(
    <div>
      <button type="button">Outside element</button>
      <Select {...props}>
        <Select.Trigger>
          <Select.Value placeholder="Choose a plan" />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.Label>Plans</Select.Label>
            <Select.Item value="free">Free</Select.Item>
            <Select.Item value="pro">Pro</Select.Item>
          </Select.Group>
          <Select.Separator />
          <Select.Item value="enterprise" disabled>
            Enterprise
          </Select.Item>
        </Select.Content>
      </Select>
    </div>,
  );
}

describe("Select", () => {
  it("renders placeholder initially and toggles the listbox on trigger click", async () => {
    const user = userEvent.setup();
    renderSelect();

    const trigger = screen.getByRole("button", { name: "Choose a plan" });

    expect(trigger).toHaveAttribute("aria-haspopup", "listbox");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    // Open
    await user.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getByRole("group")).toBeInTheDocument();
    expect(screen.getByRole("separator")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Free" })).toBeInTheDocument();

    // Close by clicking trigger again
    await user.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("selects an option, updates trigger label, closes listbox, and marks it aria-selected", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSelect({ onValueChange });

    const trigger = screen.getByRole("button", { name: "Choose a plan" });
    await user.click(trigger);

    await user.click(screen.getByRole("option", { name: "Pro" }));

    expect(onValueChange).toHaveBeenCalledWith("pro");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(trigger).toHaveTextContent("Pro");

    // Reopen and verify aria-selected state
    await user.click(trigger);

    expect(screen.getByRole("option", { name: "Pro" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("option", { name: "Free" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("resolves nested defaultValue label before the listbox is ever opened", async () => {
    const user = userEvent.setup();
    renderSelect({ defaultValue: "pro" });

    // Even while closed, collectItemLabels should resolve "Pro" inside Select.Group
    const trigger = screen.getByRole("button", { name: "Pro" });
    expect(trigger).toBeInTheDocument();

    await user.click(trigger);
    expect(screen.getByRole("option", { name: "Pro" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("does not select or close when clicking a disabled option", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    renderSelect({ onValueChange });

    const trigger = screen.getByRole("button", { name: "Choose a plan" });
    await user.click(trigger);

    const disabledOption = screen.getByRole("option", { name: "Enterprise" });
    expect(disabledOption).toBeDisabled();

    await user.click(disabledOption);

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(trigger).toHaveTextContent("Choose a plan");
  });

  it("disables the trigger and prevents opening when Select root is disabled", async () => {
    const user = userEvent.setup();
    renderSelect({ disabled: true });

    const trigger = screen.getByRole("button", { name: "Choose a plan" });

    expect(trigger).toBeDisabled();
    expect(trigger).toHaveAttribute("aria-disabled", "true");

    await user.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("closes on Escape and restores focus to the trigger", async () => {
    const user = userEvent.setup();
    renderSelect();

    const trigger = screen.getByRole("button", { name: "Choose a plan" });
    await user.click(trigger);

    // Move focus onto an option so we genuinely prove Escape restores focus
    const freeOption = screen.getByRole("option", { name: "Free" });
    freeOption.focus();
    expect(freeOption).toHaveFocus();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes on outside click, but stays open when clicking non-option content inside", async () => {
    const user = userEvent.setup();
    renderSelect();

    await user.click(screen.getByRole("button", { name: "Choose a plan" }));

    // Clicking the group label inside the listbox should keep it open
    await user.click(screen.getByText("Plans"));
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    // Clicking outside should close it
    await user.click(screen.getByRole("button", { name: "Outside element" }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("works in controlled mode via value and onValueChange", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    const { rerender } = render(
      <Select value="free" onValueChange={onValueChange}>
        <Select.Trigger>
          <Select.Value placeholder="Choose a plan" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="free">Free</Select.Item>
          <Select.Item value="pro">Pro</Select.Item>
        </Select.Content>
      </Select>,
    );

    const trigger = screen.getByRole("button", { name: "Free" });
    await user.click(trigger);
    await user.click(screen.getByRole("option", { name: "Pro" }));

    // Callback fires, but displayed value waits for parent to pass updated `value`
    expect(onValueChange).toHaveBeenCalledWith("pro");
    expect(trigger).toHaveTextContent("Free");

    rerender(
      <Select value="pro" onValueChange={onValueChange}>
        <Select.Trigger>
          <Select.Value placeholder="Choose a plan" />
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="free">Free</Select.Item>
          <Select.Item value="pro">Pro</Select.Item>
        </Select.Content>
      </Select>,
    );

    expect(trigger).toHaveTextContent("Pro");
  });

  it("supports asChild on Trigger and Item", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <Select onValueChange={onValueChange}>
        <Select.Trigger asChild>
          <div role="button">Custom trigger</div>
        </Select.Trigger>
        <Select.Content>
          <Select.Item value="alpha" asChild>
            <div>Alpha</div>
          </Select.Item>
        </Select.Content>
      </Select>,
    );

    const trigger = screen.getByRole("button", { name: "Custom trigger" });
    expect(trigger.tagName).toBe("DIV");

    await user.click(trigger);

    const option = screen.getByRole("option", { name: "Alpha" });
    expect(option.tagName).toBe("DIV");

    await user.click(option);
    expect(onValueChange).toHaveBeenCalledWith("alpha");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("throws when sub-components are rendered outside <Select>", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => render(<Select.Trigger>Orphan</Select.Trigger>)).toThrow();

    consoleSpy.mockRestore();
  });
});
