import { configureStore } from "@reduxjs/toolkit";

import studentReducer from "../features/students/studentSlice.ts";

export  const storage = configureStore({
  reducer: {
    students: studentReducer
  }
});