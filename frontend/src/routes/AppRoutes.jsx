import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import WorkspaceSelection from "../pages/auth/WorkspaceSelection";

import ProtectedRoute from "./ProtectedRoute";

import OrganizationList from "../pages/organization/OrganizationList";
import CreateOrganization from "../pages/organization/CreateOrganization";
import OrganizationDashboard from "../pages/organization/OrganizationDashboard";
import OrganizationMembers from "../pages/organization/OrganizationMembers";

import Invitations from "../pages/organization/Invitations";

import IndividualDashboard from "../pages/individual/IndividualDashboard";


const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}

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
          path="/invitations"
          element={<Invitations />}
        />
          {/* Organization */}

          <Route
            path="/organization"
            element={<OrganizationList />}
          />

          <Route
            path="/organization/create"
            element={<CreateOrganization />}
          />

          <Route
            path="/organization/:organizationId/members"
            element={<OrganizationMembers />}
          />

          <Route
            path="/organization/:organizationId"
            element={<OrganizationDashboard />}
          />

          {/* Team */}

          <Route
            path="/team"
            element={
              <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                Team Dashboard
              </div>
            }
          />

          {/* Individual */}

          <Route
            path="/individual"
            element={<IndividualDashboard />}
          />

        </Route>

        {/* Default */}

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;