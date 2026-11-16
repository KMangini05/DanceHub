import { createContext, useContext, useState, useEffect } from "react";
import { announcements as initialAnnouncements, events as initialEvents } from "../data/teamData";

// Create the context
const DanceContext = createContext();

// Create the provider
export function DanceProvider({ children }) {

  // Store learning progress for each routine
  const [learnedRoutines, setLearnedRoutines] = useState(() => {
    const savedProgress = localStorage.getItem("dancehub-progress");

    return savedProgress ? JSON.parse(savedProgress) : {};
  });

  // Store announcements and load saved announcements
  const [announcements, setAnnouncements] = useState(() => {
    const savedAnnouncements = localStorage.getItem("dancehub-announcements");

    return savedAnnouncements
        ? JSON.parse(savedAnnouncements)
        : initialAnnouncements;
    });

    // Store team events and load previously saved events
const [events, setEvents] = useState(() => {
  const savedEvents = localStorage.getItem("dancehub-events");

  return savedEvents
    ? JSON.parse(savedEvents)
    : initialEvents;
});

  // Save progress whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "dancehub-progress",
      JSON.stringify(learnedRoutines)
    );
  }, [learnedRoutines]);

  // Save announcements whenever they change
  useEffect(() => {
    localStorage.setItem(
        "dancehub-announcements",
        JSON.stringify(announcements)
    );
    }, [announcements]);

// Save events whenever they change
useEffect(() => {
  localStorage.setItem(
    "dancehub-events",
    JSON.stringify(events)
  );
}, [events]);

  // Check whether a routine has been learned
  const isRoutineLearned = (routineId) => {
    return learnedRoutines[routineId] || false;
  };

  // Change the learning status of a routine
  const toggleRoutineLearned = (routineId) => {
    setLearnedRoutines((previous) => ({
      ...previous,
      [routineId]: !previous[routineId]
    }));
  };

  // Add a new team announcement
  const addAnnouncement = (newAnnouncement) => {
    const announcement = {
        ...newAnnouncement,
        id: crypto.randomUUID(),
        date: new Date().toLocaleDateString("en-CA")
    };

    setAnnouncements((previous) => [
        announcement,
        ...previous
    ]);
    };

    // Delete an announcement by its ID
    const deleteAnnouncement = (announcementId) => {
        setAnnouncements((previous) =>
        previous.filter(
            (announcement) => announcement.id !== announcementId
        )
    );
    };

    // Add a new team event
const addEvent = (newEvent) => {
  const event = {
    ...newEvent,
    id: crypto.randomUUID()
  };

  setEvents((previous) => [
    ...previous,
    event
  ]);
};

// Delete a team event by its ID
const deleteEvent = (eventId) => {
  setEvents((previous) =>
    previous.filter((event) => event.id !== eventId)
  );
};

  return (
    <DanceContext.Provider
      value={{
        learnedRoutines,
        isRoutineLearned,
        toggleRoutineLearned,
        announcements,
        addAnnouncement,
        deleteAnnouncement,
        events,
        addEvent,
        deleteEvent
      }}
    >
      {children}
    </DanceContext.Provider>
  );
}

// Custom hook to access the context
export function useDance() {
  return useContext(DanceContext);
}