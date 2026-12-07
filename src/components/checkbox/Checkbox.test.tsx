import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./Checkbox";

describe("Checkbox", () => {
  it("toggles checked state on click and Space key in uncontrolled mode", async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Accept terms" />);

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    // Keyboard toggle via Space while focused
    await user.keyboard(" ");
    expect(checkbox).not.toBeChecked();
  });

  it("respects defaultChecked initial state", () => {
    render(<Checkbox aria-label="Subscribe" defaultChecked />);

    expect(screen.getByRole("checkbox", { name: "Subscribe" })).toBeChecked();
  });

  it("works in controlled mode via checked and onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    const { rerender } = render(
      <Checkbox
        aria-label="Enable notifications"
        checked={false}
        onChange={onChange}
      />,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "Enable notifications",
    });

    await user.click(checkbox);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(checkbox).not.toBeChecked();

    rerender(
      <Checkbox
        aria-label="Enable notifications"
        checked={true}
        onChange={onChange}
      />,
    );
    expect(checkbox).toBeChecked();
  });

  it("does not toggle or fire onChange when disabled", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <Checkbox aria-label="Locked option" disabled onChange={onChange} />,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Locked option" });
    expect(checkbox).toBeDisabled();

    await user.click(checkbox);

    expect(checkbox).not.toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("toggles when clicking an associated label", async () => {
    const user = userEvent.setup();

    render(
      <div>
        <Checkbox id="newsletter" />
        <label htmlFor="newsletter">Receive product updates</label>
      </div>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "Receive product updates",
    });
    expect(checkbox).not.toBeChecked();

    await user.click(screen.getByText("Receive product updates"));
    expect(checkbox).toBeChecked();
  });
});
