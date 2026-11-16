import { Link, useParams } from "react-router-dom";
import { routines } from "../data/teamData";
import { useDance } from "../context/DanceContext";

function RoutineDetails() {
  // Get the routine ID from the URL
  const { routineId } = useParams();

  const {isRoutineLearned, toggleRoutineLearned } = useDance();

  const isLearned = isRoutineLearned(routineId);

  // Find the routine that matches the ID
  const routine = routines.find(
    (routine) => routine.id === Number(routineId)
  );

  // Display a message if the routine does not exist
  if (!routine) {
    return (
      <main className="page-content">
        <h2>Routine Not Found</h2>
        <p>Sorry, we couldn't find that choreography routine.</p>
        <Link to="/choreography" className="routine-link">
          Back to Choreography
        </Link>
      </main>
    );
  }

  return (
    <main className="page-content">
      <h2>{routine.title}</h2>

      <div className="routine-details">
        <p><strong>Category:</strong> {routine.category}</p>
        <p><strong>Difficulty:</strong> {routine.difficulty}</p>
        <p><strong>Duration:</strong> {routine.duration}</p>

        <h3>Description</h3>
        <p>{routine.description}</p>

        <h3>Choreography Notes</h3>
        <p>{routine.notes}</p>

        {/* Choreography learning progress */}
        <div className="routine-progress">
            <h3>My Learning Progress</h3>

            <p>
                Status: {isLearned ? "Learned!" : "Still Practicing"}
            </p>

            <button
                className="progress-button"
                onClick={() => toggleRoutineLearned(routineId)}
            >
                {isLearned ? "Mark as Still Practicing" : "Mark as Learned"}
            </button>
        </div>

        <h3>Practice Video</h3>

        {routine.videoUrl ? (
          <a
            href={routine.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch Practice Video
          </a>
        ) : (
          <p>No practice video has been added yet.</p>
        )}
      </div>

      <Link to="/choreography" className="routine-link">
        Back to Choreography
      </Link>
    </main>
  );
}

export default RoutineDetails;