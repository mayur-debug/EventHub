const IndividualDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="text-3xl font-bold">
          Individual Dashboard
        </h1>

        <p className="mt-3 text-slate-400">
          Welcome to your personal EventHub workspace.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">
              My Events
            </h2>

            <p className="mt-2 text-slate-400">
              Events you have registered for will appear here.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">
              Certificates
            </h2>

            <p className="mt-2 text-slate-400">
              Your earned certificates will appear here.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-lg font-semibold">
              Profile
            </h2>

            <p className="mt-2 text-slate-400">
              Manage your EventHub profile.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default IndividualDashboard;