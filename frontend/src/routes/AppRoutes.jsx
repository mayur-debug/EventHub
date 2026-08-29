import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// =========================
// AUTH PAGES
// =========================

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import WorkspaceSelection from "../pages/auth/WorkspaceSelection";


// =========================
// PROTECTED ROUTE
// =========================

import ProtectedRoute from "./ProtectedRoute";


// =========================
// ORGANIZATION PAGES
// =========================

import OrganizationList from "../pages/organization/OrganizationList";

import CreateOrganization from "../pages/organization/CreateOrganization";

import OrganizationDashboard from "../pages/organization/OrganizationDashboard";

import OrganizationMembers from "../pages/organization/OrganizationMembers";

import Invitations from "../pages/organization/Invitations";

import OrganizationPlaceholder from "../pages/organization/OrganizationPlaceholder";


// =========================
// ORGANIZATION LAYOUT
// =========================

import OrganizationLayout from "../layouts/OrganizationLayout";


// =========================
// EVENT PAGES
// =========================

import Events from "../pages/event/Events";

import CreateEvent from "../pages/event/CreateEvent";

import EventDetails from "../pages/event/EventDetails";

import EditEvent from "../pages/event/EditEvent";

import EventParticipants from "../pages/event/EventParticipants";

import MyEvents from "../pages/event/MyEvents";


// =========================
// INDIVIDUAL PAGE
// =========================

import IndividualDashboard from "../pages/individual/IndividualDashboard";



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

          {/* =========================
              WORKSPACE
          ========================= */}

          <Route
            path="/workspace"
            element={<WorkspaceSelection />}
          />

          <Route
            path="/invitations"
            element={<Invitations />}
          />
          <Route
  path="/my-events"
  element={<MyEvents />}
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

            {/* =========================
                ORGANIZATION DASHBOARD
            ========================= */}

            <Route
              index
              element={<OrganizationDashboard />}
            />


            {/* =========================
                EVENTS
            ========================= */}

            {/* EVENT LIST */}

            <Route
              path="events"
              element={<Events />}
            />


            {/* CREATE EVENT */}

            <Route
              path="events/create"
              element={<CreateEvent />}
            />


            {/* EVENT DETAILS */}

            <Route
              path="events/:eventId"
              element={<EventDetails />}
            />
            <Route
              path="events/:eventId/participants"
              element={<EventParticipants />}
            />
            
            {/* EDIT EVENT */}

            <Route
              path="events/:eventId/edit"
              element={<EditEvent />}
            />


            {/* =========================
                MEMBERS
            ========================= */}

            <Route
              path="members"
              element={<OrganizationMembers />}
            />


            {/* =========================
                TEAMS
            ========================= */}

            <Route
              path="teams"
              element={
                <OrganizationPlaceholder
                  title="Teams"
                  icon="🤝"
                />
              }
            />


            {/* =========================
                BUDGET
            ========================= */}

            <Route
              path="budget"
              element={
                <OrganizationPlaceholder
                  title="Budget"
                  icon="💰"
                />
              }
            />


            {/* =========================
                ANALYTICS
            ========================= */}

            <Route
              path="analytics"
              element={
                <OrganizationPlaceholder
                  title="Analytics"
                  icon="📊"
                />
              }
            />


            {/* =========================
                ACTIVITY
            ========================= */}

            <Route
              path="activity"
              element={
                <OrganizationPlaceholder
                  title="Activity"
                  icon="🔔"
                />
              }
            />


            {/* =========================
                SETTINGS
            ========================= */}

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
              <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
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
            DEFAULT ROUTE
        ========================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
};


export default AppRoutes;