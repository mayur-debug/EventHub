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

import OrganizationLayout from "../layouts/OrganizationLayout";

import OrganizationPlaceholder from "../pages/organization/OrganizationPlaceholder";  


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

          {/* ORGANIZATION */}

        <Route
          path="/organization"
          element={<OrganizationList />}
        />

        <Route
          path="/organization/create"
          element={<CreateOrganization />}
        />

        {/* ORGANIZATION WORKSPACE */}

        <Route
          path="/organization/:organizationId"
          element={<OrganizationLayout />}
        >
          <Route
            index
            element={<OrganizationDashboard />}
          />

          <Route
            path="events"
            element={
              <OrganizationPlaceholder
                title="Events"
                icon="📅"
              />
            }
          />

          <Route
            path="members"
            element={<OrganizationMembers />}
          />

          <Route
            path="teams"
            element={
              <OrganizationPlaceholder
                title="Teams"
                icon="🤝"
              />
            }
          />

          <Route
            path="budget"
            element={
              <OrganizationPlaceholder
                title="Budget"
                icon="💰"
              />
            }
          />

          <Route
            path="analytics"
            element={
              <OrganizationPlaceholder
                title="Analytics"
                icon="📊"
              />
            }
          />

          <Route
            path="activity"
            element={
              <OrganizationPlaceholder
                title="Activity"
                icon="🔔"
              />
            }
          />

          <Route
            path="settings"
            element={
              <OrganizationPlaceholder
                title="Organization Settings"
                icon="⚙️"
              />
            }
          />
        </Route>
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