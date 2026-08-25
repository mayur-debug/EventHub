import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getOrganizationById,
} from "../../features/organizations/organizationApi";

const OrganizationDashboard = () => {
  const { organizationId } = useParams();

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
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading organization...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
        <div className="max-w-md rounded-xl border border-red-500/30 bg-slate-900 p-8 text-center">

          <h1 className="text-xl font-bold text-red-400">
            Unable to Access Organization
          </h1>

          <p className="mt-3 text-slate-400">
            {error}
          </p>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="border-b border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-8">

          <div className="flex items-center gap-5">

            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-600 text-3xl">
              🏢
            </div>

            <div>
              <div className="flex items-center gap-3">

                <h1 className="text-3xl font-bold">
                  {organization?.name}
                </h1>

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  {organization?.memberRole}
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

      <main className="mx-auto max-w-7xl px-6 py-10">

        <div className="flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            Dashboard
          </h2>

          <button
            onClick={() =>
              window.location.href =
              `/organization/${organizationId}/members`
            }
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
          >
            Manage Members
          </button>

        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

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

      </main>
    </div>
  );
};

export default OrganizationDashboard;