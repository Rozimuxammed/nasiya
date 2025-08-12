import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  loading: false,
  error: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, { payload }) => {
      state.user = payload;
    },
    logOut: (state) => {
      state.user = null;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
    setLoading: (state) => {
      state.loading = !state.loading;
    },
    setError: (state, { payload }) => {
      state.error = payload;
    },
  },
});

export const { setUser, logOut, setLoading, setError } = authSlice.actions;

export default authSlice.reducer;
