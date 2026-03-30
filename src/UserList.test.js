
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import UserList from "./UserList";

// Helper to wrap with router
function renderWithRouter(ui) {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
}

describe("UserList component", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test("shows loading initially", () => {
    fetch.mockImplementation(() =>
      new Promise(() => {}) // Never resolves
    );

    renderWithRouter(<UserList />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  test("renders list of users after fetch", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
      ],
    });

    renderWithRouter(<UserList />);

    // Wait for users to be rendered
    await waitFor(() => {
      expect(screen.getByText("Alice")).toBeInTheDocument();
      expect(screen.getByText("Bob")).toBeInTheDocument();
    });

    expect(screen.getByText("Alice").closest("a")).toHaveAttribute("href", "/users/1");
    expect(screen.getByText("Bob").closest("a")).toHaveAttribute("href", "/users/2");
  });

  test("renders error if fetch fails", async () => {
    fetch.mockRejectedValueOnce(new Error("Network error"));

    renderWithRouter(<UserList />);

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
      expect(screen.getByText(/network error/i)).toBeInTheDocument();
    });
  });
});
