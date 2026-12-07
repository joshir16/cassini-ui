import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Pagination, type PaginationRootProps } from "./Pagination";

function TestPagination(props: Partial<PaginationRootProps>) {
  return (
    <Pagination totalItems={25} pageSize={10} {...props}>
      <Pagination.Content>
        <Pagination.Info />
        <Pagination.Controls>
          <Pagination.Previous>Previous</Pagination.Previous>
          <Pagination.Current />
          <Pagination.Next>Next</Pagination.Next>
        </Pagination.Controls>
      </Pagination.Content>
    </Pagination>
  );
}

describe("Pagination", () => {
  it("navigates forward and backward in uncontrolled mode and enforces boundaries", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    render(<TestPagination onPageChange={onPageChange} />);

    expect(
      screen.getByRole("navigation", { name: "Pagination" }),
    ).toBeInTheDocument();

    const prev = screen.getByRole("button", { name: "Previous" });
    const next = screen.getByRole("button", { name: "Next" });

    // Page 1 of 3
    expect(prev).toBeDisabled();
    expect(next).toBeEnabled();
    expect(screen.getByText(/Showing/)).toHaveTextContent(
      "Showing 1 to 10 of 25",
    );
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 1 / 3");

    // Page 2 of 3
    await user.click(next);
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    expect(prev).toBeEnabled();
    expect(next).toBeEnabled();
    expect(screen.getByText(/Showing/)).toHaveTextContent(
      "Showing 11 to 20 of 25",
    );
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 2 / 3");

    // Page 3 of 3 (last page clips endItem to totalItems)
    await user.click(next);
    expect(onPageChange).toHaveBeenLastCalledWith(3);
    expect(next).toBeDisabled();
    expect(screen.getByText(/Showing/)).toHaveTextContent(
      "Showing 21 to 25 of 25",
    );
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 3 / 3");

    // Step back to page 2
    await user.click(prev);
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    expect(next).toBeEnabled();
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 2 / 3");
  });

  it("works in controlled mode via page and onPageChange", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    const { rerender } = render(
      <TestPagination page={2} totalPages={4} onPageChange={onPageChange} />,
    );

    const prev = screen.getByRole("button", { name: "Previous" });
    const next = screen.getByRole("button", { name: "Next" });

    // Clicking Next notifies parent, but displayed page waits for `page` prop
    await user.click(next);
    expect(onPageChange).toHaveBeenLastCalledWith(3);
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 2 / 4");

    rerender(
      <TestPagination page={3} totalPages={4} onPageChange={onPageChange} />,
    );
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 3 / 4");

    await user.click(prev);
    expect(onPageChange).toHaveBeenLastCalledWith(2);
  });

  it("clamps out-of-range page numbers and handles zero items safely", () => {
    const { rerender } = render(<TestPagination page={99} />);

    // Clamped to ceiling (3)
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 3 / 3");
    expect(screen.getByText(/Showing/)).toHaveTextContent(
      "Showing 21 to 25 of 25",
    );
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();

    // Clamped to floor (1)
    rerender(<TestPagination page={0} />);
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 1 / 3");
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();

    // Zero items renders "No results" and avoids "Page 1 / 0"
    rerender(<TestPagination totalItems={0} />);
    expect(screen.getByText("No results")).toBeInTheDocument();
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 1 / 1");
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("guards against pageSize <= 0 and honors explicit totalPages override", () => {
    const { rerender } = render(<TestPagination totalItems={5} pageSize={0} />);

    expect(screen.getByText(/Page/)).toHaveTextContent("Page 1 / 5");

    rerender(<TestPagination totalItems={5} pageSize={10} totalPages={4} />);
    expect(screen.getByText(/Page/)).toHaveTextContent("Page 1 / 4");
  });

  it("hides completely when hideOnSinglePage is true and only one page exists", () => {
    const { rerender } = render(
      <TestPagination totalItems={5} pageSize={10} hideOnSinglePage />,
    );

    expect(
      screen.queryByRole("navigation", { name: "Pagination" }),
    ).not.toBeInTheDocument();

    rerender(<TestPagination totalItems={15} pageSize={10} hideOnSinglePage />);

    expect(
      screen.getByRole("navigation", { name: "Pagination" }),
    ).toBeInTheDocument();
  });

  it("disables all controls when disabled is set on Pagination", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    render(
      <TestPagination defaultPage={2} disabled onPageChange={onPageChange} />,
    );

    const prev = screen.getByRole("button", { name: "Previous" });
    const next = screen.getByRole("button", { name: "Next" });

    expect(prev).toBeDisabled();
    expect(next).toBeDisabled();

    await user.click(prev);
    await user.click(next);

    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("provides accessible aria-labels for icon-only Previous and Next buttons", () => {
    render(
      <Pagination totalPages={3} defaultPage={2}>
        <Pagination.Content>
          <Pagination.Controls>
            <Pagination.Previous />
            <Pagination.Next />
          </Pagination.Controls>
        </Pagination.Content>
      </Pagination>,
    );

    expect(
      screen.getByRole("button", { name: "Go to previous page" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Go to next page" }),
    ).toBeInTheDocument();
  });

  it("supports asChild links and blocks navigation when aria-disabled", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();

    render(
      <Pagination defaultPage={1} totalPages={2} onPageChange={onPageChange}>
        <Pagination.Content>
          <Pagination.Controls>
            <Pagination.Previous asChild>
              <a href="#prev">Prev link</a>
            </Pagination.Previous>
            <Pagination.Next asChild>
              <a href="#next">Next link</a>
            </Pagination.Next>
          </Pagination.Controls>
        </Pagination.Content>
      </Pagination>,
    );

    const prevLink = screen.getByRole("link", { name: "Prev link" });
    const nextLink = screen.getByRole("link", { name: "Next link" });

    // On page 1: anchor uses aria-disabled (not HTML disabled) and blocks clicks
    expect(prevLink).toHaveAttribute("aria-disabled", "true");
    expect(prevLink).not.toHaveAttribute("disabled");

    await user.click(prevLink);
    expect(onPageChange).not.toHaveBeenCalled();

    // Clicking enabled Next link advances to page 2
    await user.click(nextLink);
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(nextLink).toHaveAttribute("aria-disabled", "true");
    expect(prevLink).not.toHaveAttribute("aria-disabled");
  });

  it("throws when sub-components are rendered outside <Pagination>", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => render(<Pagination.Next />)).toThrow();

    consoleSpy.mockRestore();
  });
});
