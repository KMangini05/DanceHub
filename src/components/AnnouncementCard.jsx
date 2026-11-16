function AnnouncementCard({ announcement }) {
  return (
    <div className="announcement-card">
      <h3>{announcement.title}</h3>

      <p>{announcement.message}</p>

      <small>Posted: {announcement.date}</small>
    </div>
  );
}

export default AnnouncementCard;