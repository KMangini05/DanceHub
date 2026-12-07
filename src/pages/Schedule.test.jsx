import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import { DanceProvider } from "../context/DanceContext";
import Schedule from "./Schedule";
import { AuthProvider } from "../context/AuthContext";

// Helper function to render Schedule with Context
function renderSchedule() {
  return render(
    <AuthProvider>
      <DanceProvider>
        <Schedule />
      </DanceProvider>
    </AuthProvider>
  );
}

describe("Schedule Page", () => {

  // Test 1: Check that the page displays events
  test("displays scheduled events", () => {
    renderSchedule();

    const practices = screen.getAllByText("Team Practice");

    expect(practices).toHaveLength(2);

    expect(
      screen.getByText("Basketball Game")
    ).toBeInTheDocument();
  });

  // Test 2: Check that clicking Game filters events
  test("filters events when Game is clicked", () => {
    renderSchedule();

    // Click the Game filter button
    fireEvent.click(
      screen.getByRole("button", { name: "Game", exact: true })
    );

    // Basketball Game should appear
    expect(
      screen.getByText("Basketball Game")
    ).toBeInTheDocument();

    // Practice events should disappear
    expect(
      screen.queryByText("Team Practice")
    ).not.toBeInTheDocument();
  });

});