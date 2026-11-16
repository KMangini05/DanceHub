import { Link } from "react-router-dom";
import { useDance } from "../context/DanceContext";

function RoutineCard({ routine }) {
  // Get learning progress from DanceContext
  const { isRoutineLearned } = useDance();

  // Check whether this routine is learned
  const isLearned = isRoutineLearned(routine.id);

  return (
    <div className="routine-card">
      <h3>{routine.title}</h3>

      <p><strong>Category:</strong> {routine.category}</p>
      <p><strong>Difficulty:</strong> {routine.difficulty}</p>
      <p><strong>Duration:</strong> {routine.duration}</p>

      <p>{routine.description}</p>

      {/* Display learning status */}
      <p className="routine-status">
        <strong>My Progress:</strong>{" "}
        <span className={isLearned ? "status-learned" : "status-practicing"}>
          {isLearned ? "✓ Learned" : "Still Practicing"}
        </span>
      </p>

      <Link
        to={`/choreography/${routine.id}`}
        className="routine-link"
      >
        View Routine
      </Link>
    </div>
  );
}

export default RoutineCard;