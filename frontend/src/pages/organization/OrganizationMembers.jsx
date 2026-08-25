import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getOrganizationMembers,
  inviteOrganizationMember,
} from "../../features/organizations/organizationApi";

const OrganizationMembers = () => {
  const { organizationId } = useParams();
  const navigate = useNavigate();

  /* ================================
     MEMBERS STATE
  ================================= */

  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ================================
     INVITATION STATE
  ================================= */

  const [showInviteModal, setShowInviteModal] =
    useState(false);

  const [inviteEmail, setInviteEmail] =
    useState("");

  const [inviteRole, setInviteRole] =
    useState("member");

  const [inviteLoading, setInviteLoading] =
    useState(false);

  const [inviteError, setInviteError] =
    useState("");

  /* ================================
     FETCH MEMBERS
  ================================= */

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

  useEffect(() => {
    if (organizationId) {
      fetchMembers();
    }
  }, [organizationId]);

  /* ================================
     INVITE MEMBER
  ================================= */

  const handleInvite = async (e) => {
    e.preventDefault();

    try {
      setInviteLoading(true);
      setInviteError("");

      await inviteOrganizationMember(
        organizationId,
        {
          email: inviteEmail,
          role: inviteRole,
        }
      );

      setInviteEmail("");
      setInviteRole("member");

      setShowInviteModal(false);

      alert(
        "Invitation sent successfully"
      );
    } catch (error) {
      console.error(
        "INVITE MEMBER ERROR:",
        error
      );

      setInviteError(
        error.response?.data?.message ||
        "Unable to send invitation"
      );
    } finally {
      setInviteLoading(false);
    }
  };

  /* ================================
     LOADING
  ================================= */

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading members...
      </div>
    );
  }

  /* ================================
     ERROR
  ================================= */

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">

        <div className="max-w-md rounded-xl border border-red-500/30 bg-slate-900 p-8 text-center">

          <h1 className="text-xl font-bold text-red-400">
            Unable to Load Members
          </h1>

          <p className="mt-3 text-slate-400">
            {error}
          </p>

          <button
            onClick={fetchMembers}
            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
          >
            Try Again
          </button>

        </div>

      </div>
    );
  }

  /* ================================
     PAGE
  ================================= */

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">

      <div className="mx-auto max-w-6xl">

        {/* ================================
           HEADER
        ================================= */}

        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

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
            onClick={() => {
              setInviteError("");
              setShowInviteModal(true);
            }}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
          >
            + Invite Member
          </button>

        </div>

        {/* ================================
           MEMBERS LIST
        ================================= */}

        {members.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center">

            <div className="text-5xl">
              👥
            </div>

            <h2 className="mt-4 text-xl font-semibold">
              No Members Found
            </h2>

            <p className="mt-2 text-slate-400">
              Invite members to start building
              your organization team.
            </p>

          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">

            {/* TABLE HEADER */}

            <div className="hidden grid-cols-3 border-b border-slate-800 px-6 py-4 text-sm font-medium text-slate-400 md:grid">

              <div>
                Member
              </div>

              <div>
                Role
              </div>

              <div>
                Status
              </div>

            </div>

            {/* MEMBER ROWS */}

            {members.map((member) => (
              <div
                key={member._id}
                className="grid gap-4 border-b border-slate-800 px-6 py-5 last:border-0 md:grid-cols-3 md:items-center"
              >

                {/* MEMBER */}

                <div className="flex items-center gap-4">

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold">

                    {member.user?.name
                      ?.charAt(0)
                      ?.toUpperCase() || "U"}

                  </div>

                  <div>

                    <p className="font-semibold">

                      {member.user?.name ||
                        "Unknown User"}

                    </p>

                    <p className="text-sm text-slate-400">

                      {member.user?.email ||
                        "No email"}

                    </p>

                  </div>

                </div>

                {/* ROLE */}

                <div>

                  <p className="mb-1 text-xs text-slate-500 md:hidden">
                    Role
                  </p>

                  <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">

                    {member.role
                      ?.replace(
                        /_/g,
                        " "
                      )}

                  </span>

                </div>

                {/* STATUS */}

                <div>

                  <p className="mb-1 text-xs text-slate-500 md:hidden">
                    Status
                  </p>

                  <span className="text-sm capitalize text-green-400">

                    {member.status}

                  </span>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* ================================
         INVITE MEMBER MODAL
      ================================= */}

      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">

          <div className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">

            {/* MODAL HEADER */}

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-xl font-bold">
                  Invite Member
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Invite an existing EventHub user
                  to your organization.
                </p>

              </div>

              <button
                type="button"
                onClick={() => {
                  if (!inviteLoading) {
                    setShowInviteModal(false);
                  }
                }}
                className="text-xl text-slate-400 hover:text-white"
              >
                ✕
              </button>

            </div>

            {/* INVITE FORM */}

            <form
              onSubmit={handleInvite}
              className="mt-6 space-y-5"
            >

              {/* EMAIL */}

              <div>

                <label className="text-sm text-slate-400">

                  User Email

                </label>

                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) =>
                    setInviteEmail(
                      e.target.value
                    )
                  }
                  placeholder="member@example.com"
                  required
                  disabled={inviteLoading}
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500 disabled:opacity-50"
                />

              </div>

              {/* ROLE */}

              <div>

                <label className="text-sm text-slate-400">

                  Organization Role

                </label>

                <select
                  value={inviteRole}
                  onChange={(e) =>
                    setInviteRole(
                      e.target.value
                    )
                  }
                  disabled={inviteLoading}
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500 disabled:opacity-50"
                >

                  <option value="member">
                    Member
                  </option>

                  <option value="volunteer">
                    Volunteer
                  </option>

                  <option value="team_lead">
                    Team Lead
                  </option>

                  <option value="event_leader">
                    Event Leader
                  </option>

                </select>

              </div>

              {/* ERROR */}

              {inviteError && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3">

                  <p className="text-sm text-red-400">
                    {inviteError}
                  </p>

                </div>
              )}

              {/* ACTION BUTTONS */}

              <div className="flex gap-3">

                <button
                  type="button"
                  onClick={() =>
                    setShowInviteModal(false)
                  }
                  disabled={inviteLoading}
                  className="flex-1 rounded-lg border border-slate-700 px-4 py-3 font-semibold text-slate-300 hover:bg-slate-800 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={inviteLoading}
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-3 font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >

                  {inviteLoading
                    ? "Sending..."
                    : "Send Invitation"}

                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
};

export default OrganizationMembers;