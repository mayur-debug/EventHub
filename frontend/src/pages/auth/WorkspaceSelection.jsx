import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const WorkspaceSelection = () => {
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const firstName = user?.firstName || "there";

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-12">

        {/* Header */}
        <div className="mb-14 text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm text-slate-400">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            EventHub Workspace
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Welcome,{" "}
            <span className="text-blue-500">
              {firstName}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            Choose how you would like to use EventHub and start
            managing, collaborating, or discovering amazing events.
          </p>

        </div>

        {/* Workspace Cards */}
        <div className="grid gap-6 md:grid-cols-3">

          {/* ORGANIZATION */}
          <button
            type="button"
            onClick={() => navigate("/organization")}
            className="group relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 p-8 text-left transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:bg-slate-900 hover:shadow-2xl hover:shadow-blue-500/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative">

              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl ring-1 ring-blue-500/20">
                🏢
              </div>

              <h2 className="text-2xl font-bold">
                Organization
              </h2>

              <p className="mt-3 min-h-[72px] leading-6 text-slate-400">
                Create and manage organizations, members,
                teams, events and everything in one place.
              </p>

              <div className="mt-8 flex items-center gap-2 font-medium text-blue-400">
                Open Organization

                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>

            </div>
          </button>


          {/* TEAM */}
          <button
            type="button"
            onClick={() => navigate("/team")}
            className="group relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 p-8 text-left transition-all duration-300 hover:-translate-y-2 hover:border-purple-500 hover:bg-slate-900 hover:shadow-2xl hover:shadow-purple-500/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-purple-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative">

              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10 text-3xl ring-1 ring-purple-500/20">
                👥
              </div>

              <h2 className="text-2xl font-bold">
                Team
              </h2>

              <p className="mt-3 min-h-[72px] leading-6 text-slate-400">
                Collaborate with your team, join organizations
                and manage events together.
              </p>

              {/* Invitations Button */}
              <div
                role="button"
                tabIndex={0}
                onClick={(event) => {
                  event.stopPropagation();
                  navigate("/invitations");
                }}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.stopPropagation();
                    navigate("/invitations");
                  }
                }}
                className="mt-6 flex cursor-pointer items-center justify-between rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 transition hover:border-purple-500 hover:bg-purple-500/10"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    📩
                  </span>

                  <div>
                    <p className="font-semibold">
                      My Invitations
                    </p>

                    <p className="text-xs text-slate-500">
                      View organization invitations
                    </p>
                  </div>
                </div>

                <span className="text-purple-400">
                  →
                </span>
              </div>

              <div className="mt-6 flex items-center gap-2 font-medium text-purple-400">
                Open Team Workspace

                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>

            </div>
          </button>


          {/* INDIVIDUAL */}
          <button
            type="button"
            onClick={() => navigate("/individual")}
            className="group relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/80 p-8 text-left transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 hover:bg-slate-900 hover:shadow-2xl hover:shadow-emerald-500/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative">

              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-3xl ring-1 ring-emerald-500/20">
                👤
              </div>

              <h2 className="text-2xl font-bold">
                Individual
              </h2>

              <p className="mt-3 min-h-[72px] leading-6 text-slate-400">
                Discover events, register, manage your tickets,
                attendance and certificates.
              </p>

              <div className="mt-8 flex items-center gap-2 font-medium text-emerald-400">
                Explore Events

                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>

            </div>
          </button>

        </div>


        {/* Footer */}
        <div className="mt-14 text-center">

          <p className="text-sm text-slate-500">
            You can switch between workspaces anytime.
          </p>

        </div>

      </div>
    </div>
  );
};

export default WorkspaceSelection;