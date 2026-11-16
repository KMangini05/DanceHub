import { routines } from "../data/teamData";
import RoutineCard from "../components/RoutineCard";
import { useDance } from "../context/DanceContext";

function Choreography() {
  // Access shared learning progress
  const { isRoutineLearned } = useDance();

  // Count how many routines are learned
  const learnedCount = routines.filter((routine) =>
    isRoutineLearned(routine.id)
  ).length;

  return (
    <main className="page-content">
      <h2>Choreography Library</h2>
      <p>Browse routines, videos, and choreography notes.</p>

      {/* Learning progress summary */}
      <div className="progress-summary">
        <h3>My Choreography Progress</h3>

        <p>
          You've learned {learnedCount} out of {routines.length} routines!
        </p>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${(learnedCount / routines.length) * 100}%`
            }}
          ></div>
        </div>
      </div>

      {/* Display choreography routines */}
      <div className="dashboard-grid">
        {routines.map((routine) => (
          <RoutineCard
            key={routine.id}
            routine={routine}
          />
        ))}
      </div>
    </main>
  );
}

export default Choreography;