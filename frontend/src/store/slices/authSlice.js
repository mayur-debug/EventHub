import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,  workspaceType: null,  isAuthenticated: false,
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
    },

    setWorkspaceType: (state, action) => {
      state.workspaceType = action.payload;
    },

    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.workspaceType = null;
      state.isAuthenticated = false;
      },
  },
});

export const {
      setCredentials,
  setWorkspaceType,  logout,
} = authSlice.actions;

export default authSlice.reducer;