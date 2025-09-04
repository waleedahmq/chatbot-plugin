import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "./chat";

export const store = configureStore({
  reducer: {
    chat: chatReducer,
  },
});

// Types for TS
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
