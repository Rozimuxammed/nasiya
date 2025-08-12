import { configureStore } from "@reduxjs/toolkit";
import auth from "../redux/slices/auth";
export const store = configureStore({
  reducer: { auth },
});
