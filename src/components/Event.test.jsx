import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import EventCard from "./EventCard";

// Create a sample event to use for testing
const mockEvent = {
  id: 1,
  title: "Team Practice",
  date: "2026-11-17",
  time: "6:00 PM",
  location: "Dance Studio",
  type: "Practice"
};

describe("EventCard Component", () => {

  // Test that the event title appears
  test("displays the event title", () => {
    render(<EventCard event={mockEvent} />);

    expect(
      screen.getByText("Team Practice")
    ).toBeInTheDocument();
  });

  // Test that the event information appears
  test("displays the event details", () => {
    render(<EventCard event={mockEvent} />);

    expect(screen.getByText(/2026-11-17/)).toBeInTheDocument();
    expect(screen.getByText(/6:00 PM/)).toBeInTheDocument();
    expect(screen.getByText(/Dance Studio/)).toBeInTheDocument();
  });

});