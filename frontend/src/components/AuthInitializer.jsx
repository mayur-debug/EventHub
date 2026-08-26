import { useEffect } from "react";
import { useDispatch } from "react-redux";

import {
  setCredentials,
  setInitializing,
} from "../store/slices/authSlice";

import {
  refreshToken,
  getCurrentUser,
} from "../features/auth/authApi";

import { setAuthToken } from "../services/api";

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const refreshData = await refreshToken();

        const accessToken =
          refreshData.accessToken;

        if (!accessToken) {
          throw new Error(
            "Access token not received"
          );
        }

        setAuthToken(accessToken);

        const userData =
          await getCurrentUser(accessToken);

        dispatch(
          setCredentials({
            user: userData.user,
            accessToken,
            workspaceType: null,
          })
        );
      } catch (error) {
        console.log(
          "No active session:",
          error.response?.data?.message ||
            error.message
        );

        setAuthToken(null);

        dispatch(setInitializing(false));
      }
    };

    initializeAuth();
  }, [dispatch]);

  return children;
};

export default AuthInitializer;