import WeatherCard from "../components/WeatherCard";
import { events } from "../data/teamData";
import { useDance } from "../context/DanceContext";

import EventCard from "../components/EventCard";
import AnnouncementCard from "../components/AnnouncementCard";

function Dashboard() {
    const { announcements, events } = useDance();

  return (
    <main className="page-content">
      <h2>Welcome to DanceHub!</h2>
      <p>Your home for team updates, schedules, and choreography.</p>

      {/* Upcoming Events Section */}
      <section className="dashboard-section">
        <h3>Upcoming Events</h3>

        <div className="dashboard-grid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Announcements Section */}
      <section className="dashboard-section">
        <h3>Team Announcements</h3>

        <div className="dashboard-grid">
          {announcements.map((announcement) => (
            <AnnouncementCard
              key={announcement.id}
              announcement={announcement}
            />
          ))}
        </div>
      </section>

      {/* Weather forecast section */}
<section className="dashboard-section">
  <h2>Weather Forecast</h2>
  <p>Check the weather before outdoor practices and performances.</p>

  <WeatherCard />
</section>
    </main>
  );
}

export default Dashboard;