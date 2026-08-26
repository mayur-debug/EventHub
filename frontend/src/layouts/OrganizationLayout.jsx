import { NavLink, Outlet, useParams } from "react-router-dom";

const OrganizationLayout = () => {
  const { organizationId } = useParams();

  const menuItems = [
    {
      name: "Overview",
      icon: "🏠",
      path: `/organization/${organizationId}`,
      end: true,
    },
    {
      name: "Events",
      icon: "📅",
      path: `/organization/${organizationId}/events`,
    },
    {
      name: "Members",
      icon: "👥",
      path: `/organization/${organizationId}/members`,
    },
    {
      name: "Teams",
      icon: "🤝",
      path: `/organization/${organizationId}/teams`,
    },
    {
      name: "Budget",
      icon: "💰",
      path: `/organization/${organizationId}/budget`,
    },
    {
      name: "Analytics",
      icon: "📊",
      path: `/organization/${organizationId}/analytics`,
    },
    {
      name: "Activity",
      icon: "🔔",
      path: `/organization/${organizationId}/activity`,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-72 shrink-0 border-r border-slate-800 bg-slate-900 lg:flex lg:flex-col">

          {/* LOGO */}
          <div className="border-b border-slate-800 px-6 py-6">

            <NavLink
              to="/organization"
              className="flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl">
                🎯
              </div>

              <div>
                <h1 className="text-xl font-bold">
                  Event<span className="text-blue-500">Hub</span>
                </h1>

                <p className="text-xs text-slate-500">
                  Organization Workspace
                </p>
              </div>
            </NavLink>

          </div>

          {/* NAVIGATION */}
          <nav className="flex-1 space-y-2 px-4 py-6">

            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Workspace
            </p>

            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <span className="text-lg">
                  {item.icon}
                </span>

                {item.name}
              </NavLink>
            ))}

          </nav>

          {/* BOTTOM */}
          <div className="border-t border-slate-800 p-4">

            <NavLink
              to={`/organization/${organizationId}/settings`}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <span className="text-lg">⚙️</span>
              Settings
            </NavLink>

            <NavLink
              to="/organization"
              className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <span className="text-lg">←</span>
              All Organizations
            </NavLink>

          </div>

        </aside>


        {/* MAIN AREA */}
        <div className="flex min-w-0 flex-1 flex-col">

          {/* MOBILE TOPBAR */}
          <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-4 lg:hidden">

            <NavLink
              to="/organization"
              className="text-lg font-bold"
            >
              Event<span className="text-blue-500">Hub</span>
            </NavLink>

            <NavLink
              to={`/organization/${organizationId}/members`}
              className="rounded-lg bg-slate-800 px-3 py-2 text-sm"
            >
              👥 Members
            </NavLink>

          </header>


          {/* PAGE CONTENT */}
          <main className="min-w-0 flex-1">
            <Outlet />
          </main>

        </div>

      </div>

    </div>
  );
};

export default OrganizationLayout;