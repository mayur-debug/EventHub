import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getOrganizationById,
} from "../../features/organizations/organizationApi";

const OrganizationDashboard = () => {
  const { organizationId } = useParams();
  const navigate = useNavigate();

  const [organization, setOrganization] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrganization = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getOrganizationById(
          organizationId
        );

        setOrganization(data.organization);
      } catch (error) {
        console.error(
          "GET ORGANIZATION ERROR:",
          error
        );

        setError(
          error.response?.data?.message ||
          "Unable to load organization"
        );
      } finally {
        setLoading(false);
      }
    };

    if (organizationId) {
      fetchOrganization();
    }
  }, [organizationId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-white">
        Loading organization...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center px-4 py-20">
        <div className="max-w-md rounded-xl border border-red-500/30 bg-slate-900 p-8 text-center">

          <h1 className="text-xl font-bold text-red-400">
            Unable to Access Organization
          </h1>

          <p className="mt-3 text-slate-400">
            {error}
          </p>

          <button
            onClick={() => navigate("/organization")}
            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500"
          >
            Back to Organizations
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="text-white">

      {/* ORGANIZATION HEADER */}

      <div className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto max-w-7xl px-6 py-8">

          <div className="flex items-center gap-5">

            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-600 text-3xl">
              🏢
            </div>

            <div>

              <div className="flex flex-wrap items-center gap-3">

                <h1 className="text-3xl font-bold">
                  {organization?.name}
                </h1>

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  {organization?.memberRole?.replace(
                    /_/g,
                    " "
                  )}
                </span>

              </div>

              <p className="mt-2 text-slate-400">
                {organization?.description ||
                  "No description available."}
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* DASHBOARD */}

      <main className="mx-auto max-w-7xl px-6 py-10">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-2xl font-bold">
              Dashboard
            </h2>

            <p className="mt-1 text-slate-400">
              Manage your organization and events.
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/members`
                )
              }
              className="rounded-lg border border-slate-700 bg-slate-800 px-5 py-3 font-semibold hover:bg-slate-700"
            >
              Manage Members
            </button>

            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/events/create`
                )
              }
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-500"
            >
              + Create Event
            </button>

          </div>

        </div>

        {/* STATS */}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <p className="text-sm text-slate-400">
              Events
            </p>

            <p className="mt-3 text-3xl font-bold">
              0
            </p>

          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <p className="text-sm text-slate-400">
              Members
            </p>

            <p className="mt-3 text-3xl font-bold">
              --
            </p>

          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <p className="text-sm text-slate-400">
              Teams
            </p>

            <p className="mt-3 text-3xl font-bold">
              0
            </p>

          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">

            <p className="text-sm text-slate-400">
              Your Role
            </p>

            <p className="mt-3 text-lg font-bold capitalize">
              {organization?.memberRole?.replace(
                /_/g,
                " "
              )}
            </p>

          </div>

        </div>

        {/* QUICK ACTIONS */}

        <div className="mt-10">

          <h2 className="text-xl font-bold">
            Quick Actions
          </h2>

          <div className="mt-5 grid gap-5 md:grid-cols-3">

            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/events/create`
                )
              }
              className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-left transition hover:border-blue-500 hover:bg-slate-800"
            >
              <div className="text-3xl">
                📅
              </div>

              <h3 className="mt-4 text-lg font-semibold">
                Create Event
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Create and manage a new event for your organization.
              </p>

            </button>

            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/members`
                )
              }
              className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-left transition hover:border-blue-500 hover:bg-slate-800"
            >
              <div className="text-3xl">
                👥
              </div>

              <h3 className="mt-4 text-lg font-semibold">
                Manage Members
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                View members, manage roles, and invite new people.
              </p>

            </button>

            <button
              onClick={() =>
                navigate("/organization")
              }
              className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-left transition hover:border-blue-500 hover:bg-slate-800"
            >
              <div className="text-3xl">
                🏢
              </div>

              <h3 className="mt-4 text-lg font-semibold">
                All Organizations
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Switch between organizations or create a new one.
              </p>

            </button>

          </div>

        </div>

      </main>

    </div>
  );
};

export default OrganizationDashboard;