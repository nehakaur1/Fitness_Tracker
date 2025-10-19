import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteWorkout, clearWorkouts } from "./workoutsSlice";

const categoryIcons = {
  Cardio: "🏃",
  Strength: "💪",
  Yoga: "🧘",
  Other: "🔥",
};

function WorkoutList() {
  const workouts = useSelector((state) => state.workouts.workouts);
  const dispatch = useDispatch();

  return (
    <div className="workout-history">
      <h2>
        📝 Workout History
        <img
          src="https://cdn-icons-png.flaticon.com/512/1048/1048953.png"
          alt="history"
        />
      </h2>

      {workouts.length === 0 ? (
        <p>No workouts logged yet.</p>
      ) : (
        <>
          <ul className="workout-list">
            {workouts.map((w) => (
              <li key={w.id} className="workout-item">
                <span className="icon">{categoryIcons[w.category]}</span>
                <div className="details">
                  <strong>{w.name}</strong> ({w.category}) <br />
                  {w.sets && `${w.sets} sets × ${w.reps} reps`}{" "}
                  {w.duration && ` | ${w.duration} min`}{" "}
                  {w.calories && ` | ${w.calories} cal`}
                </div>
                <button onClick={() => dispatch(deleteWorkout(w.id))}>❌</button>
              </li>
            ))}
          </ul>

          <button
            className="clear-all-btn"
            onClick={() => dispatch(clearWorkouts())}
          >
            Clear All
          </button>
        </>
      )}
    </div>
  );
}

export default WorkoutList;
