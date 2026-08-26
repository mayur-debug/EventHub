import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  workspaceType: null,

  isAuthenticated: false,

  // Important: prevents ProtectedRoute from redirecting
  // before we finish checking the refresh token.
  isInitializing: true,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;

      state.workspaceType =
        action.payload.workspaceType || null;

      state.isAuthenticated = true;
      state.isInitializing = false;
    },

    setWorkspaceType: (state, action) => {
      state.workspaceType = action.payload;
    },

    setInitializing: (state, action) => {
      state.isInitializing = action.payload;
    },

    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.workspaceType = null;

      state.isAuthenticated = false;
      state.isInitializing = false;
    },
  },
});

export const {
  setCredentials,
  setWorkspaceType,
  setInitializing,
  logout,
} = authSlice.actions;

export default authSlice.reducer;