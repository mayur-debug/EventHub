import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import WorkspaceSelection from "../pages/auth/WorkspaceSelection";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Protected Routes */}

        <Route element={<ProtectedRoute />}>

          <Route
            path="/workspace"
            element={<WorkspaceSelection />}
          />

          <Route
            path="/organization"
            element={
              <div>
                Organization Dashboard
              </div>
            }
          />

          <Route
            path="/team"
            element={
              <div>
                Team Dashboard
              </div>
            }
          />

          <Route
            path="/individual"
            element={
              <div>
                Individual Dashboard
              </div>
            }
          />

        </Route>

        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center">
              EventHub
            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;