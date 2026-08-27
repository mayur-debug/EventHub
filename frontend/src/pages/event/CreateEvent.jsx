import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createEvent as createEventApi } from "../../features/events/eventApi";
const CreateEvent = () => {
  const navigate = useNavigate();
  const { organizationId } = useParams();

  const [form, setForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    location: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  try {
    setLoading(true);
    setError("");

    const data = await createEventApi(
      organizationId,
      form
    );

    console.log("EVENT CREATED:", data);

    navigate(
      `/organization/${organizationId}/events`
    );

  } catch (error) {
    console.error(
      "CREATE EVENT ERROR:",
      error
    );

    setError(
      error.response?.data?.message ||
        "Unable to create event"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="text-white">

      {/* HEADER */}

      <div className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

          <div>

            <button
              type="button"
              onClick={() =>
                navigate(`/organization/${organizationId}`)
              }
              className="mb-3 text-sm text-slate-400 hover:text-white"
            >
              ← Back to Organization
            </button>

            <h1 className="text-3xl font-bold">
              Create Event
            </h1>

            <p className="mt-2 text-slate-400">
              Create and publish a new event for your organization.
            </p>

          </div>

        </div>

      </div>

      {/* FORM */}

      <main className="mx-auto max-w-3xl px-6 py-10">

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-6"
        >

          {/* EVENT NAME */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Event Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter event name"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          {/* DESCRIPTION */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe your event..."
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          {/* DATE */}

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block text-sm font-medium">
                Start Date
              </label>

              <input
                type="datetime-local"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm font-medium">
                End Date
              </label>

              <input
                type="datetime-local"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

          </div>

          {/* LOCATION */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Online or physical location"
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>

          {/* ERROR */}

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </p>
          )}

          {/* BUTTONS */}

          <div className="flex justify-end gap-4 border-t border-slate-800 pt-6">

            <button
              type="button"
              onClick={() =>
                navigate(`/organization/${organizationId}`)
              }
              className="rounded-lg border border-slate-700 px-5 py-3 font-semibold hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Event"}
            </button>

          </div>

        </form>

      </main>

    </div>
  );
};

export default CreateEvent;