import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = () => {
  const {
    isAuthenticated,
    isInitializing,
  } = useSelector((state) => state.auth);

  // Wait until refresh-token authentication check finishes
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-3xl mb-4">
            🎯
          </div>

          <p className="text-slate-400">
            Loading EventHub...
          </p>
        </div>
      </div>
    );
  }

  return isAuthenticated
    ? <Outlet />
    : <Navigate to="/login" replace />;
};

export default ProtectedRoute;