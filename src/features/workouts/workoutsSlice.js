import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  workouts: [],
};

const workoutsSlice = createSlice({
  name: "workouts",
  initialState,
  reducers: {
    addWorkout: (state, action) => {
      state.workouts.push({
        id: Date.now(),
        ...action.payload,
      });
    },
    deleteWorkout: (state, action) => {
      state.workouts = state.workouts.filter((w) => w.id !== action.payload);
    },
    clearWorkouts: (state) => {
      state.workouts = [];
    },
  },
});

export const { addWorkout, deleteWorkout, clearWorkouts } =
  workoutsSlice.actions;

export default workoutsSlice.reducer;
