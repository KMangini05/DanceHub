function EventCard({ event }) {
  return (
    <div className="event-card">
      <h3>{event.title}</h3>

      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Time:</strong> {event.time}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Type:</strong> {event.type}</p>
    </div>
  );
}

export default EventCard;