import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getOrganizationMembers,
} from "../../features/organizations/organizationApi";

const OrganizationMembers = () => {
  const { organizationId } = useParams();
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setLoading(true);
        setError("");

        const data =
          await getOrganizationMembers(
            organizationId
          );

        setMembers(data.members || []);
      } catch (error) {
        console.error(
          "GET MEMBERS ERROR:",
          error
        );

        setError(
          error.response?.data?.message ||
          "Unable to load members"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, [organizationId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading members...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
        <div className="rounded-xl border border-red-500/30 bg-slate-900 p-8 text-center">
          <h1 className="text-xl font-bold text-red-400">
            Unable to Load Members
          </h1>

          <p className="mt-3 text-slate-400">
            {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">

      <div className="mx-auto max-w-6xl">

        <div className="mb-8 flex items-center justify-between">

          <div>
            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}`
                )
              }
              className="mb-3 text-sm text-blue-400 hover:text-blue-300"
            >
              ← Back to Dashboard
            </button>

            <h1 className="text-3xl font-bold">
              Organization Members
            </h1>

            <p className="mt-2 text-slate-400">
              {members.length} active member(s)
            </p>
          </div>

          <button
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
          >
            + Invite Member
          </button>

        </div>

        {members.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center">
            <p className="text-slate-400">
              No members found.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">

            <div className="grid grid-cols-3 border-b border-slate-800 px-6 py-4 text-sm text-slate-400">
              <div>Member</div>
              <div>Role</div>
              <div>Status</div>
            </div>

            {members.map((member) => (
              <div
                key={member._id}
                className="grid grid-cols-3 items-center border-b border-slate-800 px-6 py-5 last:border-0"
              >

                <div>
                  <p className="font-semibold">
                    {member.user?.name ||
                      "Unknown User"}
                  </p>

                  <p className="text-sm text-slate-400">
                    {member.user?.email}
                  </p>
                </div>

                <div>
                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                    {member.role.replace(
                      /_/g,
                      " "
                    )}
                  </span>
                </div>

                <div>
                  <span className="text-sm text-green-400">
                    {member.status}
                  </span>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
};

export default OrganizationMembers;