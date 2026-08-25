import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import {
  refreshToken,
  getCurrentUser,
} from "../../features/auth/authApi";

import {
  setCredentials,
  logout,
} from "../../store/slices/authSlice";

import {
  setAuthToken,
} from "../../services/api";

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const refreshData = await refreshToken();

        const accessToken =
          refreshData.accessToken;

        setAuthToken(accessToken);

        const userData =
          await getCurrentUser(accessToken);

        dispatch(
          setCredentials({
            user: userData.user,
            accessToken,
            workspaceType: "individual",
          })
        );
      } catch (error) {
        console.log(
          "No active session"
        );

        setAuthToken(null);

        dispatch(logout());
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading EventHub...
      </div>
    );
  }

  return children;
};

export default AuthInitializer;