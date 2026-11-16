import { useState } from "react";
import { useDance } from "../context/DanceContext";

function CoachManagement() {
  // Access announcements and the add function from Context
  const { announcements, addAnnouncement, deleteAnnouncement, events, addEvent, deleteEvent } = useDance();

  // Store the information entered into the form
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  // Store event form information
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [eventType, setEventType] = useState("Practice");

  // Handle submitting a new announcement
  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent empty announcements
    if (!title.trim() || !message.trim()) {
      return;
    }

    // Add the announcement to DanceContext
    addAnnouncement({
      title: title.trim(),
      message: message.trim()
    });

    // Clear the form after submitting
    setTitle("");
    setMessage("");
  };

  // Handle creating a new event
const handleEventSubmit = (e) => {
  e.preventDefault();

  if (
    !eventTitle.trim() ||
    !eventDate ||
    !eventTime ||
    !eventLocation.trim()
  ) {
    return;
  }

  // Convert 24-hour time to a readable format
  const [hours, minutes] = eventTime.split(":");
  const hour = Number(hours);

  const formattedTime = `${hour % 12 || 12}:${minutes} ${
    hour >= 12 ? "PM" : "AM"
  }`;

  addEvent({
    title: eventTitle.trim(),
    date: eventDate,
    time: formattedTime,
    location: eventLocation.trim(),
    type: eventType
  });

  // Clear the form
  setEventTitle("");
  setEventDate("");
  setEventTime("");
  setEventLocation("");
  setEventType("Practice");
};

  return (
    <main className="page-content">
      <h2>Coach Management</h2>
      <p>Manage team announcements and updates.</p>

      {/* Form for creating announcements */}
      <section className="coach-section">
        <h3>Create Announcement</h3>

        <form className="announcement-form" onSubmit={handleSubmit}>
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

  <form
    className="announcement-form"
    onSubmit={handleEventSubmit}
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