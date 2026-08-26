import { useParams } from "react-router-dom";

const OrganizationPlaceholder = ({ title, icon }) => {
  const { organizationId } = useParams();

  return (
    <div className="p-6 md:p-10">

      <div className="mx-auto max-w-5xl">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">

          <div className="text-5xl">
            {icon}
          </div>

          <h1 className="mt-5 text-3xl font-bold">
            {title}
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-slate-400">
            This module will be built next as part of the
            EventHub organization workspace.
          </p>

          <div className="mt-6 rounded-lg bg-slate-950 px-4 py-3 text-xs text-slate-500">
            Organization ID: {organizationId}
          </div>

        </div>

      </div>

    </div>
  );
};

export default OrganizationPlaceholder;