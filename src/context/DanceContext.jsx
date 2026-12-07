import { createContext, useContext, useState, useEffect } from "react";
import { announcements as initialAnnouncements, events as initialEvents } from "../data/teamData";
import { useAuth } from "./AuthContext";
import { getAllDancers } from "../services/authService";

// Create the context
const DanceContext = createContext();

// Create the provider
export function DanceProvider({ children }) {

  const { user, hasRole } = useAuth();
  const username = user?.username;

  // Store learning progress for each routine
  const [userProgress, setUserProgress] = useState(() => {
    const savedProgress = localStorage.getItem("dancehub-user-progress");

    try {
      return savedProgress ? JSON.parse(savedProgress) || {} : {};
    } catch {
      return {};
    }
  });

  // Create unique key for current user
  const userKey = username ? `user-${username}` : null;

  // Access only the current user's learning progress
  const learnedRoutines = userKey
    ? userProgress[userKey] || {}
    : {};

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
      "dancehub-user-progress",
      JSON.stringify(userProgress)
    );
  }, [userProgress]);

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
    if (!userKey) return;

    setUserProgress((previous) => {
      const currentProgress = previous[userKey] || {};

      return {
        ...previous,
        [userKey]: {
          ...currentProgress,
          [routineId]: !currentProgress[routineId]
        }
      };
    });
  };

  // Retrieve choreography progress for all dancers
  const getTeamProgress = () => {
    // Only coaches can access team progress
    if (!hasRole("coach")) {
      return [];
    }

    const dancers = getAllDancers();

    return dancers.map((dancer) => ({
      username: dancer.username,
      learnedRoutines: userProgress[`user-${dancer.username}`] || {}
    }));
  };

  // Add a new team announcement
  const addAnnouncement = (newAnnouncement) => {
    if (!hasRole("coach")) return;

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
      if (!hasRole("coach")) return;

        setAnnouncements((previous) =>
        previous.filter(
            (announcement) => announcement.id !== announcementId
        )
    );
    };

    // Add a new team event
const addEvent = (newEvent) => {
  if (!hasRole("coach")) return;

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
  if (!hasRole("coach")) return;
  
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
        getTeamProgress,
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