import { useState } from "react";
import { teamMembers } from "../data/teamData";
import TeamMemberCard from "../components/TeamMemberCard";

function Team() {
  // Store what the user types into the search bar
  const [searchTerm, setSearchTerm] = useState("");

  // Filter team members based on name or role
  const filteredMembers = teamMembers.filter((member) => {
    const search = searchTerm.toLowerCase();

    return (
      member.name.toLowerCase().includes(search) ||
      member.role.toLowerCase().includes(search)
    );
  });

  return (
    <main className="page-content">
      <h2>Meet the Team</h2>
      <p>Get to know your teammates and coaches!</p>

      {/* Search bar */}
      <div className="team-search">
        <input
          type="text"
          placeholder="Search by name or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Display team members */}
      <div className="dashboard-grid">
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <TeamMemberCard
              key={member.id}
              member={member}
            />
          ))
        ) : (
          <p>No team members found.</p>
        )}
      </div>
    </main>
  );
}

export default Team;