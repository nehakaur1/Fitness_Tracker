import React from "react";
import AddWorkout from "../features/workouts/Addworkout.jsX";


function Dashboard() {
  return (
    <div className="container">
      <h2>
        🔥 Welcome to Your Fitness Tracker
        <img
          src="https://cdn-icons-png.flaticon.com/512/1048/1048953.png"
          alt="fitness"
        />
      </h2>
      <p>Stay consistent, log your workouts, and track your progress!</p>

      {/* AddWorkout inside the same container */}
      <AddWorkout />
    </div>
  );
}

export default Dashboard;
