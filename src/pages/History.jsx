import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearWorkouts, deleteWorkout } from "../features/workouts/workoutsSlice";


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
        <p className="empty-msg">No workouts logged yet.</p>
      ) : (
        <>
          <ul className="workout-list">
            {workouts.map((w) => (
              <li key={w.id} className="workout-item">
                <span className="icon">{categoryIcons[w.category] || "🔥"}</span>
                <div className="details">
                  <strong>{w.name}</strong> <span className="category">({w.category})</span>
                  <div className="meta">
                    {w.sets && w.reps && <span>{w.sets} sets × {w.reps} reps</span>}
                    {w.duration && <span>{w.duration} min</span>}
                    {w.calories && <span>{w.calories} cal</span>}
                  </div>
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
