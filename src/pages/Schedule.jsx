import { useState } from "react";
import { useDance } from "../context/DanceContext";
import EventCard from "../components/EventCard";

function Schedule() {
    const { events } = useDance();
  // Store which event category is selected
  const [filter, setFilter] = useState("All");

  // Filter events based on the selected category
  const filteredEvents = events.filter((event) => {
    if (filter === "All") {
      return true;
    }

    return event.type === filter;
  });

  return (
    <main className="page-content">
      <h2>Team Schedule</h2>
      <p>View upcoming practices, games, and performances.</p>

      {/* Event filter buttons */}
      <div className="schedule-filters">
        {["All", "Practice", "Game", "Performance"].map((type) => (
          <button
            key={type}
            className={filter === type ? "filter-button active" : "filter-button"}
            onClick={() => setFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Display filtered events */}
      <div className="dashboard-grid">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <p>No events found in this category.</p>
        )}
      </div>
    </main>
  );
}

export default Schedule;