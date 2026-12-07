import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DropdownMenu, type DropdownMenuRootProps } from "./DropdownMenu";

function renderMenu(
  props: Partial<DropdownMenuRootProps> = {},
  handlers: { onEdit?: () => void; onDelete?: () => void } = {},
) {
  return render(
    <div>
      <button type="button">Outside element</button>
      <DropdownMenu {...props}>
        <DropdownMenu.Trigger>Open menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>Actions</DropdownMenu.Label>
          <DropdownMenu.Separator />
          <DropdownMenu.Item onClick={handlers.onEdit}>Edit</DropdownMenu.Item>
          <DropdownMenu.Item disabled onClick={handlers.onDelete}>
            Delete
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </div>,
  );
}

describe("DropdownMenu", () => {
  it("toggles open and closed when clicking the trigger", async () => {
    const user = userEvent.setup();
    renderMenu();

    const trigger = screen.getByRole("button", { name: "Open menu" });

    // Closed initially
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    // Open on first click
    await user.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("separator")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Edit" })).toBeInTheDocument();

    // Close on second click
    await user.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("calls onClick and closes the menu when an item is clicked", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();

    renderMenu({ defaultOpen: true }, { onEdit });

    await user.click(screen.getByRole("menuitem", { name: "Edit" }));

    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("does not fire onClick or close the menu when a disabled item is clicked", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();

    renderMenu({ defaultOpen: true }, { onDelete });

    const deleteItem = screen.getByRole("menuitem", { name: "Delete" });
    expect(deleteItem).toBeDisabled();

    await user.click(deleteItem);

    expect(onDelete).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("closes when pressing Escape", async () => {
    const user = userEvent.setup();
    renderMenu({ defaultOpen: true });

    expect(screen.getByRole("menu")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("closes on outside click, but stays open when clicking non-item content inside", async () => {
    const user = userEvent.setup();
    renderMenu({ defaultOpen: true });

    // Clicking the label inside the menu should keep it open
    await user.click(screen.getByText("Actions"));
    expect(screen.getByRole("menu")).toBeInTheDocument();

    // Clicking outside the menu and trigger should close it
    await user.click(screen.getByRole("button", { name: "Outside element" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("works in controlled mode via open and onOpenChange", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    const { rerender } = render(
      <DropdownMenu open={false} onOpenChange={onOpenChange}>
        <DropdownMenu.Trigger>Open menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Profile</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    // Clicking trigger notifies parent, but menu waits for `open` prop
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    // Parent sets open={true}
    rerender(
      <DropdownMenu open={true} onOpenChange={onOpenChange}>
        <DropdownMenu.Trigger>Open menu</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item>Profile</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    expect(screen.getByRole("menu")).toBeInTheDocument();

    // Selecting an item notifies parent to close
    await user.click(screen.getByRole("menuitem", { name: "Profile" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("supports asChild on Trigger and Item", async () => {
    const user = userEvent.setup();

    render(
      <DropdownMenu>
        <DropdownMenu.Trigger asChild>
          <span role="button">Custom trigger</span>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item asChild>
            <a href="/settings" onClick={(e) => e.preventDefault()}>
              Settings
            </a>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Custom trigger" });
    expect(trigger.tagName).toBe("SPAN");

    await user.click(trigger);

    const link = screen.getByRole("menuitem", { name: "Settings" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/settings");

    await user.click(link);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("throws when sub-components are rendered outside <DropdownMenu>", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() =>
      render(<DropdownMenu.Trigger>Orphan</DropdownMenu.Trigger>),
    ).toThrow();

    consoleSpy.mockRestore();
  });
});
