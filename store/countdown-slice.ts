import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CountdownState = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  progress: number;
};

const initialState: CountdownState = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  progress: 0,
};

const countdownSlice = createSlice({
  name: "countdown",
  initialState,
  reducers: {
    updateCountdown: (_state, action: PayloadAction<CountdownState>) =>
      action.payload,
  },
});

export const { updateCountdown } = countdownSlice.actions;
export default countdownSlice.reducer;
