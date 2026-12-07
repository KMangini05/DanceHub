import { useState } from "react";
import { useDance } from "../context/DanceContext";
import { routines } from "../data/teamData";
import { validateText } from "../utils/validation";

function CoachManagement() {
  // Access announcements and the add function from Context
  const { 
    announcements, 
    addAnnouncement, 
    deleteAnnouncement, 
    events, 
    addEvent, 
    deleteEvent,
    getTeamProgress
  } = useDance();

  // Retrieve all dancers and their progress
  const teamProgress = getTeamProgress();

  // Calculate the total number of possible completed routines
  const totalPossibleRoutines = teamProgress.length * routines.length;

  // Calculate the total number of learned routines
  const totalLearnedRoutines = teamProgress.reduce((total, dancer) => {
    return total + routines.filter(
      (routine) => dancer.learnedRoutines[routine.id]
    ).length;
  }, 0);

  // Calculate overall tea, progress percentage
  const teamPercentage = totalPossibleRoutines > 0
    ? Math.round((totalLearnedRoutines / totalPossibleRoutines) * 100)
    : 0;

  // Store the information entered into the form
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [announcementError, setAnnouncementError] = useState("");

  // Store event form information
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [eventType, setEventType] = useState("Practice");
  const [eventError, setEventError] = useState("");

  // Handle submitting a new announcement
  const handleSubmit = (e) => {
    e.preventDefault();
    setAnnouncementError("");

    try {
      // Validate announcement input
      const cleanTitle = validateText(title, "Announcement title", 100);
      const cleanMessage = validateText(message, "Announcement message", 1000);

      // Add the validated announcement
      addAnnouncement({
        title: cleanTitle,
        message: cleanMessage
      });

      // Clear the form after submitting
      setTitle("");
      setMessage("");
    } catch (error) {
      setAnnouncementError(error.message);
    }
  };

  // Handle creating a new event
const handleEventSubmit = (e) => {
  e.preventDefault();
  setEventError("");

  try {
    // Validate event input
    const cleanTitle = validateText(eventTitle, "Event title", 100);
    const cleanLocation = validateText(eventLocation, "Event location", 150);

    // Validate date and time
    if (!eventDate || !eventTime) {
      throw new Error("Event date and time are required.");
    }

    // Validate event type
    if (!["Practice", "Game", "Performance"].includes(eventType)) {
      throw new Error("Invalid event type.");
    }

    // Convert 24-hour time to a readable format
    const [hours, minutes] = eventTime.split(":");
    const hour = Number(hours);

    const formattedTime = `${hour % 12 || 12}:${minutes} ${
      hour >= 12 ? "PM" : "AM"
    }`;

    // Add the validated event
    addEvent({
      title: cleanTitle,
      date: eventDate,
      time: formattedTime,
      location: cleanLocation,
      type: eventType
    });

    // Clear the form
    setEventTitle("");
    setEventDate("");
    setEventTime("");
    setEventLocation("");
    setEventType("Practice");

  } catch (error) {
    setEventError(error.message);
  }
};

  return (
    <main className="page-content">
      <h2>Coach Management</h2>
      <p>Manage team announcements, events, and choreography progress.</p>

      {/* Team choreography progress */}
      <section className="coach-section">
        <h3>Team Choreography Progress</h3>

        <p>Monitor your dancers as they learn team routines.</p>

        {/* Overall team progress */}
        <div className="progress-summary">
          <h3>Overall Team Progress</h3>

          <p>
            {totalLearnedRoutines} of {totalPossibleRoutines} routines learned
          </p>

          <strong>{teamPercentage}% Complete</strong>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${teamPercentage}%` }}
            />
          </div>
        </div>

        {/* Individual dancer progress */}
        <h3>Individual Dancer Progress</h3>

        {teamProgress.length === 0 && (
          <p>No dancer accounts are currently registered.</p>
        )}

        <div className="team-progress-grid">
          {teamProgress.map((dancer) => {

            // Calculate individual learning progress
            const learnedCount = routines.filter(
              (routine) => dancer.learnedRoutines[routine.id]
            ).length;

            const percentage = routines.length > 0
              ? Math.round((learnedCount / routines.length) * 100)
              : 0;

              return (
                <div
                  className="dancer-progress-card"
                  key={dancer.username}
                >
                  <h4>{dancer.username}</h4>

                  <p>
                    {learnedCount} of {routines.length} routines learned
                  </p>

                  <strong>{percentage}% Complete</strong>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  {/* Individual routine statuses */}
                  <div className="dancer-routine-list">
                    {routines.map((routine) => (
                      <div
                        className="dancer-routine-row"
                        key={routine.id}
                      >
                        <span>{routine.title}</span>

                        <span
                          className={
                            dancer.learnedRoutines[routine.id]
                              ? "status-learned"
                              : "status-practicing"
                          }
                        >
                          {dancer.learnedRoutines[routine.id]
                            ? "✓ Learned"
                            : "Practicing"}
                        </span>
                      </div>
                    ))}
                  </div>
              </div>
            );
          })}
        </div>
      </section>



      {/* Form for creating announcements */}
      <section className="coach-section">
        <h3>Create Announcement</h3>

          {announcementError && (
            <p className="form-error" role="alert">
              {announcementError}
            </p>
          )}

        <form className="announcement-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="announcement-title">
            Announcement Title
          </label>

          <input
            id="announcement-title"
            type="text"
            placeholder="Enter announcement title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label htmlFor="announcement-message">
            Announcement Message
          </label>

          <textarea
            id="announcement-message"
            placeholder="Enter your announcement..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="4"
            required
          />

          <button type="submit" className="coach-button">
            Post Announcement
          </button>
        </form>
      </section>

      {/* Display existing announcements */}
      <section className="coach-section">
        <h3>Posted Announcements</h3>

        {announcements.map((announcement) => (
          <div className="coach-announcement" key={announcement.id}>
            <h4>{announcement.title}</h4>
            <p>{announcement.message}</p>
            <small>Posted: {announcement.date}</small>

            {/* Delete this announcement */}
            <button
                type="button"
                className="delete-button"
                onClick={() => deleteAnnouncement(announcement.id)}
            >
                Delete Announcement
            </button>
          </div>
        ))}
      </section>


{/* Form for creating team events */}
<section className="coach-section">
  <h3>Create Team Event</h3>

  {eventError && (
    <p className="form-error" role="alert">
      {eventError}
    </p>
  )}

  <form
    className="announcement-form"
    onSubmit={handleEventSubmit} 
    noValidate
  >
    <label htmlFor="event-title">Event Title</label>
    <input
      id="event-title"
      type="text"
      placeholder="Enter event title..."
      value={eventTitle}
      onChange={(e) => setEventTitle(e.target.value)}
      required
    />

    <label htmlFor="event-date">Date</label>
    <input
      id="event-date"
      type="date"
      value={eventDate}
      onChange={(e) => setEventDate(e.target.value)}
      required
    />

    <label htmlFor="event-time">Time</label>
    <input
      id="event-time"
      type="time"
      value={eventTime}
      onChange={(e) => setEventTime(e.target.value)}
      required
    />

    <label htmlFor="event-location">Location</label>
    <input
      id="event-location"
      type="text"
      placeholder="Enter event location..."
      value={eventLocation}
      onChange={(e) => setEventLocation(e.target.value)}
      required
    />

    <label htmlFor="event-type">Event Type</label>
    <select
      id="event-type"
      value={eventType}
      onChange={(e) => setEventType(e.target.value)}
    >
      <option value="Practice">Practice</option>
      <option value="Game">Game</option>
      <option value="Performance">Performance</option>
    </select>

    <button type="submit" className="coach-button">
      Add Event
    </button>
  </form>
</section>

{/* Display scheduled events */}
<section className="coach-section">
  <h3>Scheduled Events</h3>

  {events.map((event) => (
    <div className="coach-announcement" key={event.id}>
      <h4>{event.title}</h4>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Time:</strong> {event.time}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Type:</strong> {event.type}</p>

      {/* Delete this event */}
      <button
        type="button"
        className="delete-button"
        onClick={() => deleteEvent(event.id)}
        >
            Delete Event
        </button>
    </div>
  ))}
</section>
    </main>
  );
}

export default CoachManagement;