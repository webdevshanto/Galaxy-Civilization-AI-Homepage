import { configureStore } from "@reduxjs/toolkit";
import countdownReducer from "./countdown-slice";

export const makeStore = () =>
  configureStore({
    reducer: {
      countdown: countdownReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
