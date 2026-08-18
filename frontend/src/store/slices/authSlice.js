import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  workspaceType: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.workspaceType = action.payload.workspaceType;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.workspaceType = null;
      state.isAuthenticated = false;
    },

    setWorkspaceType: (state, action) => {
      state.workspaceType = action.payload;
    },
  },
});

export const {
  setCredentials,
  logout,
  setWorkspaceType,
} = authSlice.actions;

export default authSlice.reducer;