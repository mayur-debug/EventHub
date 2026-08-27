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

import CreateEvent from "../pages/event/CreateEvent";


const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            PUBLIC ROUTES
        ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =========================
            PROTECTED ROUTES
        ========================= */}

        <Route element={<ProtectedRoute />}>

          {/* WORKSPACE */}

          <Route
            path="/workspace"
            element={<WorkspaceSelection />}
          />

          <Route
            path="/invitations"
            element={<Invitations />}
          />


          {/* =========================
              ORGANIZATION LIST
          ========================= */}

          <Route
            path="/organization"
            element={<OrganizationList />}
          />

          <Route
            path="/organization/create"
            element={<CreateOrganization />}
          />


          {/* =========================
              ORGANIZATION WORKSPACE
          ========================= */}

          <Route
            path="/organization/:organizationId"
            element={<OrganizationLayout />}
          >

            {/* ORGANIZATION DASHBOARD */}

            <Route
              index
              element={<OrganizationDashboard />}
            />


            {/* EVENTS */}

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
              path="events/create"
              element={<CreateEvent />}
            />


            {/* MEMBERS */}

            <Route
              path="members"
              element={<OrganizationMembers />}
            />


            {/* TEAMS */}

            <Route
              path="teams"
              element={
                <OrganizationPlaceholder
                  title="Teams"
                  icon="🤝"
                />
              }
            />


            {/* BUDGET */}

            <Route
              path="budget"
              element={
                <OrganizationPlaceholder
                  title="Budget"
                  icon="💰"
                />
              }
            />


            {/* ANALYTICS */}

            <Route
              path="analytics"
              element={
                <OrganizationPlaceholder
                  title="Analytics"
                  icon="📊"
                />
              }
            />


            {/* ACTIVITY */}

            <Route
              path="activity"
              element={
                <OrganizationPlaceholder
                  title="Activity"
                  icon="🔔"
                />
              }
            />


            {/* SETTINGS */}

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


          {/* =========================
              TEAM
          ========================= */}

          <Route
            path="/team"
            element={
              <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                Team Dashboard
              </div>
            }
          />


          {/* =========================
              INDIVIDUAL
          ========================= */}

          <Route
            path="/individual"
            element={<IndividualDashboard />}
          />

        </Route>


        {/* =========================
            DEFAULT
        ========================= */}

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;