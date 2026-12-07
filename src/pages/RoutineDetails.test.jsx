import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect, beforeEach, vi } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { DanceProvider } from "../context/DanceContext";
import RoutineDetails from "./RoutineDetails";

// Simulate an authenticated dance for testing
vi.mock("../context/AuthContext", () => ({
    useAuth: () => ({
        user: {
            username: "testdancer",
            role: "dancer"
        },
        isAuthenticated: true,
        hasRole: (role) => role === "dancer"
    })
}));

// Clear saved progress before each test
beforeEach(() => {
  localStorage.clear();
});

// Render RoutineDetails with Context and React Router
function renderRoutineDetails() {
  return render(
    <MemoryRouter initialEntries={["/choreography/1"]}>
      <DanceProvider>
        <Routes>
          <Route
            path="/choreography/:routineId"
            element={<RoutineDetails />}
          />
        </Routes>
      </DanceProvider>
    </MemoryRouter>
  );
}

describe("RoutineDetails Page", () => {

  // Test 1: Check that routine information appears
  test("displays routine details", () => {
    renderRoutineDetails();

    expect(
      screen.getByText("Game Day Hip Hop")
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Intermediate/)
    ).toBeInTheDocument();
  });

  // Test 2: Check that learning progress updates
  test("updates routine progress when button is clicked", () => {
    renderRoutineDetails();

    // Find the button used to mark a routine as learned
    const progressButton = screen.getByRole("button", {
      name: /mark as learned/i
    });

    //Confirm the button starts with the correct text
    expect(progressButton).toHaveTextContent(/mark as learned/i);

    // Click the button
    fireEvent.click(progressButton);

    // Check that the progress status updates
    expect(progressButton).not.toHaveTextContent(/mark as learned/i);
  });

});