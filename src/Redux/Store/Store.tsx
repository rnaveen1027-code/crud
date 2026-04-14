import { configureStore } from "@reduxjs/toolkit";
import departmentReducer from "./Slice/DepartmentSlice";

export const store = configureStore({
  reducer: {
    departments: departmentReducer
  }
});