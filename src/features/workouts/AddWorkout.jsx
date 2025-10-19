import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addWorkout } from "./workoutsSlice";

function AddWorkout() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: "",
    sets: "",
    reps: "",
    duration: "",
    calories: "",
    category: "Cardio",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return;
    dispatch(addWorkout(form));
    setForm({
      name: "",
      sets: "",
      reps: "",
      duration: "",
      calories: "",
      category: "Cardio",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>➕ Add Workout</h3>
      <select name="category" value={form.category} onChange={handleChange}>
        <option>Cardio</option>
        <option>Strength</option>
        <option>Yoga</option>
        <option>Other</option>
      </select>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Exercise Name"
        required
      />
      <input
        name="sets"
        value={form.sets}
        onChange={handleChange}
        placeholder="Sets"
        type="number"
      />
      <input
        name="reps"
        value={form.reps}
        onChange={handleChange}
        placeholder="Reps"
        type="number"
      />
      <input
        name="duration"
        value={form.duration}
        onChange={handleChange}
        placeholder="Duration (min)"
        type="number"
      />
      <input
        name="calories"
        value={form.calories}
        onChange={handleChange}
        placeholder="Calories Burned"
        type="number"
      />
      <button type="submit">Add Workout</button>
    </form>
  );
}

export default AddWorkout;
