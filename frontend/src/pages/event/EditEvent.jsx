import {
  useEffect,
  useState,
} from "react";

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
  // FORMAT DATE FOR INPUT
  // =========================

  const formatDateForInput = (date) => {

    if (!date) return "";

    const eventDate = new Date(date);

    const year =
      eventDate.getFullYear();

    const month =
      String(
        eventDate.getMonth() + 1
      ).padStart(2, "0");

    const day =
      String(
        eventDate.getDate()
      ).padStart(2, "0");

    const hours =
      String(
        eventDate.getHours()
      ).padStart(2, "0");

    const minutes =
      String(
        eventDate.getMinutes()
      ).padStart(2, "0");


    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };


  // =========================
  // FETCH EVENT
  // =========================

  useEffect(() => {

    const fetchEvent = async () => {

      try {

        setLoading(true);

        setError("");

        const data =
          await getEventById(
            eventId
          );

        const event = data.event;


        setForm({
          name: event.name || "",

          description:
            event.description || "",

          startDate:
            formatDateForInput(
              event.startDate
            ),

          endDate:
            formatDateForInput(
              event.endDate
            ),

          location:
            event.location || "",
        });


      } catch (error) {

        console.error(
          "GET EVENT ERROR:",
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
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (event) => {

    setForm({
      ...form,

      [event.target.name]:
        event.target.value,
    });

  };


  // =========================
  // HANDLE SUBMIT
  // =========================

  const handleSubmit = async (
    event
  ) => {

    event.preventDefault();


    try {

      setSaving(true);

      setError("");


      const data =
        await updateEvent(
          eventId,
          form
        );


      console.log(
        "EVENT UPDATED:",
        data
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
  // UI
  // =========================

  return (

    <div className="text-white">


      {/* HEADER */}

      <div className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto max-w-3xl px-6 py-8">


          <button
            type="button"
            onClick={() =>
              navigate(
                `/organization/${organizationId}/events/${eventId}`
              )
            }
            className="mb-3 text-sm text-slate-400 hover:text-white"
          >

            ← Back to Event

          </button>


          <h1 className="text-3xl font-bold">

            Edit Event

          </h1>


          <p className="mt-2 text-slate-400">

            Update your event details.

          </p>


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
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 outline-none focus:border-blue-500"
            />

          </div>


          {/* DATES */}

          <div className="grid gap-6 md:grid-cols-2">


            {/* START DATE */}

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


            {/* END DATE */}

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

            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">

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
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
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