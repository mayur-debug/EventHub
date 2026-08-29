import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getEventById,
  updateEvent,
} from "../../features/events/eventApi";


const EditEvent = () => {
  const navigate = useNavigate();

  const {
    organizationId,
    eventId,
  } = useParams();


  const [form, setForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    location: "",
  });


  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");


  // =========================
  // FETCH EVENT
  // =========================

  useEffect(() => {

    const fetchEvent = async () => {

      try {

        setLoading(true);
        setError("");


        const data =
          await getEventById(eventId);


        const event = data.event;


        setForm({
          name: event.name || "",

          description:
            event.description || "",

          startDate: event.startDate
            ? formatDateForInput(
                event.startDate
              )
            : "",

          endDate: event.endDate
            ? formatDateForInput(
                event.endDate
              )
            : "",

          location:
            event.location || "",
        });


      } catch (error) {

        console.error(
          "GET EVENT FOR EDIT ERROR:",
          error
        );


        setError(
          error.response?.data?.message ||
          "Unable to load event"
        );

      } finally {

        setLoading(false);

      }

    };


    if (eventId) {
      fetchEvent();
    }

  }, [eventId]);


  // =========================
  // FORMAT DATE
  // =========================

  const formatDateForInput = (
    date
  ) => {

    const value =
      new Date(date);


    const year =
      value.getFullYear();

    const month =
      String(
        value.getMonth() + 1
      ).padStart(2, "0");

    const day =
      String(
        value.getDate()
      ).padStart(2, "0");

    const hours =
      String(
        value.getHours()
      ).padStart(2, "0");

    const minutes =
      String(
        value.getMinutes()
      ).padStart(2, "0");


    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };


  // =========================
  // CHANGE
  // =========================

  const handleChange = (event) => {

    setForm({
      ...form,

      [event.target.name]:
        event.target.value,
    });

  };


  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    try {

      setSaving(true);
      setError("");


      if (
        new Date(form.endDate) <=
        new Date(form.startDate)
      ) {

        setError(
          "End date must be after start date."
        );

        setSaving(false);

        return;
      }


      await updateEvent(
        eventId,
        form
      );


      navigate(
        `/organization/${organizationId}/events/${eventId}`
      );


    } catch (error) {

      console.error(
        "UPDATE EVENT ERROR:",
        error
      );


      setError(
        error.response?.data?.message ||
        "Unable to update event"
      );

    } finally {

      setSaving(false);

    }

  };


  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (
      <div className="flex items-center justify-center py-20 text-white">
        Loading event...
      </div>
    );

  }


  // =========================
  // PAGE
  // =========================

  return (
    <div className="text-white">


      {/* HEADER */}

      <div className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto max-w-4xl px-6 py-8">

          <button
            type="button"
            onClick={() =>
              navigate(
                `/organization/${organizationId}/events/${eventId}`
              )
            }
            className="mb-4 text-sm text-slate-400 hover:text-white"
          >
            ← Back to Event
          </button>


          <h1 className="text-3xl font-bold">
            Edit Event
          </h1>


          <p className="mt-2 text-slate-400">
            Update your event information.
          </p>

        </div>

      </div>


      {/* FORM */}

      <main className="mx-auto max-w-4xl px-6 py-10">

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900 p-8"
        >


          {/* NAME */}

          <div>

            <label className="mb-2 block text-sm font-medium">
              Event Name
            </label>


            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none transition focus:border-blue-500"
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
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none transition focus:border-blue-500"
            />

          </div>


          {/* DATES */}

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
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none transition focus:border-blue-500"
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
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none transition focus:border-blue-500"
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
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none transition focus:border-blue-500"
            />

          </div>


          {/* ERROR */}

          {error && (

            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">

              {error}

            </div>

          )}


          {/* BUTTONS */}

          <div className="flex justify-end gap-4 border-t border-slate-800 pt-6">

            <button
              type="button"
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/events/${eventId}`
                )
              }
              className="rounded-lg border border-slate-700 px-5 py-3 font-semibold hover:bg-slate-800"
            >
              Cancel
            </button>


            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : "Save Changes"}
            </button>

          </div>

        </form>

      </main>

    </div>
  );
};


export default EditEvent;