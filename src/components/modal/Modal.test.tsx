import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Modal, type ModalRootProps } from "./Modal";

// Small helper so we don't repeat the same JSX in every test
function renderModal(props: Partial<ModalRootProps> = {}) {
  return render(
    <Modal {...props}>
      <Modal.Trigger>Open modal</Modal.Trigger>
      <Modal.Content>
        <Modal.Header>
          <Modal.Title>Delete account</Modal.Title>
          <Modal.Close>Close</Modal.Close>
        </Modal.Header>
        <Modal.Body>
          <Modal.Description>This action cannot be undone.</Modal.Description>
          <p>Modal body content</p>
        </Modal.Body>
        <Modal.Footer>
          <Modal.Close>Cancel</Modal.Close>
        </Modal.Footer>
      </Modal.Content>
    </Modal>,
  );
}

describe("Modal", () => {
  it("opens on trigger click and closes on Close button click", async () => {
    const user = userEvent.setup();
    renderModal();

    const trigger = screen.getByRole("button", { name: "Open modal" });

    // Closed initially
    expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // Open
    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: "Delete account" });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription("This action cannot be undone.");
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    // Close via Modal.Close
    await user.click(screen.getByRole("button", { name: "Close" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when pressing Escape", async () => {
    const user = userEvent.setup();
    renderModal({ defaultOpen: true });

    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes when clicking the backdrop, but stays open when clicking inside", async () => {
    const user = userEvent.setup();
    renderModal({ defaultOpen: true });

    const dialog = screen.getByRole("dialog");

    // Clicking inside the modal body should NOT close it
    await user.click(screen.getByText("Modal body content"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    // Clicking the backdrop wrapper outside the dialog SHOULD close it
    await user.click(dialog.parentElement!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("locks body scroll while open and restores it when closed", async () => {
    const user = userEvent.setup();
    document.body.style.overflow = "auto";

    renderModal();
    expect(document.body.style.overflow).toBe("auto");

    await user.click(screen.getByRole("button", { name: "Open modal" }));
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(document.body.style.overflow).toBe("auto");

    document.body.style.overflow = "";
  });

  it("works in controlled mode via open and onOpenChange", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    const { rerender } = render(
      <Modal open={false} onOpenChange={onOpenChange}>
        <Modal.Trigger>Open modal</Modal.Trigger>
        <Modal.Content>
          <Modal.Title>Controlled</Modal.Title>
        </Modal.Content>
      </Modal>,
    );

    // Clicking trigger asks parent to open, but modal waits for `open` prop
    await user.click(screen.getByRole("button", { name: "Open modal" }));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // Parent updates `open` to true
    rerender(
      <Modal open={true} onOpenChange={onOpenChange}>
        <Modal.Trigger>Open modal</Modal.Trigger>
        <Modal.Content>
          <Modal.Title>Controlled</Modal.Title>
        </Modal.Content>
      </Modal>,
    );
    expect(
      screen.getByRole("dialog", { name: "Controlled" }),
    ).toBeInTheDocument();

    // Pressing Escape asks parent to close
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("supports asChild on Trigger and Close", async () => {
    const user = userEvent.setup();

    render(
      <Modal>
        <Modal.Trigger asChild>
          <span role="button">Custom trigger</span>
        </Modal.Trigger>
        <Modal.Content>
          <Modal.Title>Slotted modal</Modal.Title>
          <Modal.Close asChild>
            <span role="button">Custom close</span>
          </Modal.Close>
        </Modal.Content>
      </Modal>,
    );

    const trigger = screen.getByRole("button", { name: "Custom trigger" });
    expect(trigger.tagName).toBe("SPAN");

    await user.click(trigger);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    const closeBtn = screen.getByRole("button", { name: "Custom close" });
    expect(closeBtn.tagName).toBe("SPAN");

    await user.click(closeBtn);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("exposes isOpen and close via Modal.Consumer", async () => {
    const user = userEvent.setup();

    render(
      <Modal defaultOpen>
        <Modal.Content>
          <Modal.Title>Consumer test</Modal.Title>
          <Modal.Consumer>
            {({ isOpen, close }) => (
              <button type="button" onClick={close}>
                Close ({isOpen ? "open" : "closed"})
              </button>
            )}
          </Modal.Consumer>
        </Modal.Content>
      </Modal>,
    );

    await user.click(screen.getByRole("button", { name: "Close (open)" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("throws an error if sub-components are rendered outside <Modal>", () => {
    // Silence React's expected error log in the test terminal
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => render(<Modal.Trigger>Orphan</Modal.Trigger>)).toThrow(
      "Modal sub-components must be rendered inside <Modal>.",
    );

    consoleSpy.mockRestore();
  });
});
