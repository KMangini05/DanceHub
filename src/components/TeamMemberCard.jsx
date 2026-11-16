function TeamMemberCard({ member }) {
  return (
    <div className="team-member-card">
      <h3>{member.name}</h3>

      <p><strong>Role:</strong> {member.role}</p>
      <p><strong>Year:</strong> {member.year}</p>
      <p><strong>Major:</strong> {member.major}</p>
    </div>
  );
}

export default TeamMemberCard;