import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getMyInvitations,
  acceptInvitation,
  rejectInvitation,
} from "../../features/organizations/organizationApi";

const Invitations = () => {
  const navigate = useNavigate();

  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingId, setProcessingId] = useState("");

  const fetchInvitations = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyInvitations();

      setInvitations(data.invitations || []);
    } catch (error) {
      console.error(
        "GET INVITATIONS ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Unable to load invitations"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvitations();
  }, []);

  const handleAccept = async (invitationId) => {
    try {
      setProcessingId(invitationId);

      await acceptInvitation(invitationId);

      setInvitations((currentInvitations) =>
        currentInvitations.filter(
          (invitation) =>
            invitation._id !== invitationId
        )
      );

      alert("Invitation accepted successfully");
    } catch (error) {
      console.error(
        "ACCEPT INVITATION ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to accept invitation"
      );
    } finally {
      setProcessingId("");
    }
  };

  const handleReject = async (invitationId) => {
    try {
      setProcessingId(invitationId);

      await rejectInvitation(invitationId);

      setInvitations((currentInvitations) =>
        currentInvitations.filter(
          (invitation) =>
            invitation._id !== invitationId
        )
      );

      alert("Invitation rejected");
    } catch (error) {
      console.error(
        "REJECT INVITATION ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to reject invitation"
      );
    } finally {
      setProcessingId("");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading invitations...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-xl border border-red-500/30 bg-slate-900 p-8 text-center">

          <h1 className="text-xl font-bold text-red-400">
            Unable to Load Invitations
          </h1>

          <p className="mt-3 text-slate-400">
            {error}
          </p>

          <button
            onClick={fetchInvitations}
            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
          >
            Try Again
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">

      <div className="mx-auto max-w-4xl">

        {/* HEADER */}

        <div className="mb-8 flex items-center justify-between">

          <div>

            <button
              onClick={() =>
                navigate("/workspace")
              }
              className="mb-3 text-sm text-blue-400 hover:text-blue-300"
            >
              ← Back to Workspace
            </button>

            <h1 className="text-3xl font-bold">
              Organization Invitations
            </h1>

            <p className="mt-2 text-slate-400">
              Manage your pending organization invitations.
            </p>

          </div>

          <div className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            {invitations.length} Pending
          </div>

        </div>

        {/* EMPTY STATE */}

        {invitations.length === 0 ? (

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-12 text-center">

            <div className="text-5xl">
              📬
            </div>

            <h2 className="mt-5 text-xl font-bold">
              No Pending Invitations
            </h2>

            <p className="mt-3 text-slate-400">
              You currently do not have any organization invitations.
            </p>

            <button
              onClick={() =>
                navigate("/workspace")
              }
              className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
            >
              Back to Workspace
            </button>

          </div>

        ) : (

          <div className="space-y-5">

            {invitations.map(
              (invitation) => (

                <div
                  key={invitation._id}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-6"
                >

                  <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                    <div className="flex items-center gap-4">

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-2xl">
                        🏢
                      </div>

                      <div>

                        <h2 className="text-xl font-bold">
                          {invitation.organization?.name}
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                          {invitation.organization?.description ||
                            "You have been invited to join this organization."}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">

                          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                            Role:{" "}
                            {invitation.role.replace(
                              /_/g,
                              " "
                            )}
                          </span>

                          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                            Invited by:{" "}
                            {invitation.invitedBy?.name ||
                              "Organization Admin"}
                          </span>

                        </div>

                      </div>

                    </div>

                    <div className="flex gap-3">

                      <button
                        onClick={() =>
                          handleReject(
                            invitation._id
                          )
                        }
                        disabled={
                          processingId ===
                          invitation._id
                        }
                        className="rounded-lg border border-red-500/30 px-5 py-3 text-sm font-semibold text-red-400 hover:bg-red-500/10 disabled:opacity-50"
                      >
                        Reject
                      </button>

                      <button
                        onClick={() =>
                          handleAccept(
                            invitation._id
                          )
                        }
                        disabled={
                          processingId ===
                          invitation._id
                        }
                        className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold hover:bg-blue-500 disabled:opacity-50"
                      >
                        {processingId ===
                        invitation._id
                          ? "Processing..."
                          : "Accept"}
                      </button>

                    </div>

                  </div>

                </div>
              )
            )}

          </div>
        )}

      </div>

    </div>
  );
};

export default Invitations;