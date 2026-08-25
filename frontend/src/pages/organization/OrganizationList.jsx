import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getMyOrganizations,
} from "../../features/organizations/organizationApi";

const OrganizationList = () => {
  const navigate = useNavigate();

  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMyOrganizations();

        setOrganizations(data.organizations || []);
      } catch (error) {
        console.error(
          "GET ORGANIZATIONS ERROR:",
          error
        );

        setError(
          error.response?.data?.message ||
          "Unable to load organizations"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrganizations();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading organizations...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">

      <div className="mx-auto max-w-5xl">

        <div className="flex items-center justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold">
              My Organizations
            </h1>

            <p className="mt-2 text-slate-400">
              Select an organization workspace or create a new one.
            </p>
          </div>

          <button
            onClick={() =>
              navigate("/organization/create")
            }
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
          >
            + Create Organization
          </button>

        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        {organizations.length === 0 ? (

          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900 p-12 text-center">

            <div className="text-5xl">
              🏢
            </div>

            <h2 className="mt-5 text-2xl font-semibold">
              No Organizations Yet
            </h2>

            <p className="mt-3 text-slate-400">
              Create your first organization and start managing
              members, teams, and events.
            </p>

            <button
              onClick={() =>
                navigate("/organization/create")
              }
              className="mt-6 rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
            >
              Create Your First Organization
            </button>

          </div>

        ) : (

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {organizations.map((organization) => (

              <button
                key={organization._id}
                onClick={() =>
                  navigate(
                    `/organization/${organization._id}`
                  )
                }
                className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-left transition hover:-translate-y-1 hover:border-blue-500"
              >

                <div className="flex items-start justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-xl">
                    🏢
                  </div>

                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                    {organization.memberRole}
                  </span>

                </div>

                <h2 className="mt-5 text-xl font-semibold">
                  {organization.name}
                </h2>

                <p className="mt-2 line-clamp-3 text-sm text-slate-400">
                  {organization.description ||
                    "No description available."}
                </p>

              </button>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default OrganizationList;