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

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const refreshData = await refreshToken();

        const accessToken = refreshData.accessToken;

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