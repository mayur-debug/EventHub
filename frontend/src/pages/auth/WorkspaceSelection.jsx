import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  setWorkspaceType,
} from "../../store/slices/authSlice";

const WorkspaceSelection = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const selectWorkspace = (workspaceType) => {
    dispatch(setWorkspaceType(workspaceType));

    if (workspaceType === "organization") {
      navigate("/organization");
    }

    if (workspaceType === "team") {
      navigate("/team");
    }

    if (workspaceType === "individual") {
      navigate("/individual");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">

      <div className="w-full max-w-3xl text-center">

        <h1 className="text-4xl font-bold">
          Welcome
          {user ? `, ${user.firstName}` : ""}
        </h1>

        <p className="mt-3 text-slate-400">
          How would you like to use EventHub?
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <button
            onClick={() =>
              selectWorkspace("organization")
            }
            className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-left hover:border-blue-500 hover:-translate-y-1 transition"
          >
            <div className="text-4xl">🏢</div>

            <h2 className="mt-5 text-xl font-semibold">
              Organization
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Manage an organization, members,
              teams and events.
            </p>
          </button>

          <button
            onClick={() =>
              selectWorkspace("team")
            }
            className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-left hover:border-blue-500 hover:-translate-y-1 transition"
          >
            <div className="text-4xl">👥</div>

            <h2 className="mt-5 text-xl font-semibold">
              Team
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Collaborate with your team and
              manage events together.
            </p>

              <button
                onClick={() => navigate("/invitations")}
                className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800"
              >
                📬 My Invitations
              </button>
          </button>

          <button
            onClick={() =>
              selectWorkspace("individual")
            }
            className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-left hover:border-blue-500 hover:-translate-y-1 transition"
          >
            <div className="text-4xl">👤</div>

            <h2 className="mt-5 text-xl font-semibold">
              Individual
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Discover events, register,
              manage tickets and certificates.
            </p>
          </button>

        </div>

      </div>
    </div>
  );
};

export default WorkspaceSelection;