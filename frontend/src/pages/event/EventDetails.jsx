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
  deleteEvent,
} from "../../features/events/eventApi";


const EventDetails = () => {

  const navigate = useNavigate();

  const {
    organizationId,
    eventId,
  } = useParams();


  const [event, setEvent] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [deleting, setDeleting] =
    useState(false);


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

        setEvent(data.event);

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
  // DELETE EVENT
  // =========================

  const handleDelete = async () => {

    const confirmed =
      window.confirm(
        `Are you sure you want to delete "${event.name}"?`
      );

    if (!confirmed) {
      return;
    }


    try {

      setDeleting(true);

      await deleteEvent(eventId);


      navigate(
        `/organization/${organizationId}/events`
      );


    } catch (error) {

      console.error(
        "DELETE EVENT ERROR:",
        error
      );

      setError(
        error.response?.data?.message ||
        "Unable to delete event"
      );

      setDeleting(false);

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
  // ERROR
  // =========================

  if (error && !event) {

    return (

      <div className="flex flex-col items-center justify-center py-20 text-white">

        <p className="text-red-400">

          {error}

        </p>


        <button
          onClick={() =>
            navigate(
              `/organization/${organizationId}/events`
            )
          }
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
        >

          Back to Events

        </button>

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

        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-6 py-8 sm:flex-row sm:items-start sm:justify-between">


          <div>

            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/events`
                )
              }
              className="mb-4 text-sm text-slate-400 hover:text-white"
            >

              ← Back to Events

            </button>


            <h1 className="text-3xl font-bold">

              {event?.name}

            </h1>


            <p className="mt-2 text-slate-400">

              Event details and information.

            </p>

          </div>


          {/* ACTION BUTTONS */}

          <div className="flex gap-3">


            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/events/${eventId}/edit`
                )
              }
              disabled={deleting}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
            >

              ✏️ Edit Event

            </button>


            <button
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-lg bg-red-600 px-5 py-3 font-semibold hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {deleting
                ? "Deleting..."
                : "🗑️ Delete"}

            </button>


          </div>

        </div>

      </div>


      {/* MAIN CONTENT */}

      <main className="mx-auto max-w-5xl px-6 py-10">


        {/* ERROR MESSAGE */}

        {error && (

          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-400">

            {error}

          </div>

        )}


        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">


          {/* DESCRIPTION */}

          <section>

            <h2 className="text-xl font-bold">

              Description

            </h2>


            <p className="mt-3 leading-7 text-slate-400">

              {event?.description ||
                "No description provided for this event."}

            </p>

          </section>


          {/* EVENT INFORMATION */}

          <section className="mt-10 border-t border-slate-800 pt-8">


            <h2 className="text-xl font-bold">

              Event Information

            </h2>


            <div className="mt-6 grid gap-6 md:grid-cols-2">


              {/* START DATE */}

              <div className="rounded-xl bg-slate-800 p-5">

                <p className="text-sm text-slate-400">

                  📅 Start Date

                </p>


                <p className="mt-2 font-semibold">

                  {event?.startDate &&
                    new Date(
                      event.startDate
                    ).toLocaleString()}

                </p>

              </div>


              {/* END DATE */}

              <div className="rounded-xl bg-slate-800 p-5">

                <p className="text-sm text-slate-400">

                  🏁 End Date

                </p>


                <p className="mt-2 font-semibold">

                  {event?.endDate &&
                    new Date(
                      event.endDate
                    ).toLocaleString()}

                </p>

              </div>


              {/* LOCATION */}

              <div className="rounded-xl bg-slate-800 p-5">

                <p className="text-sm text-slate-400">

                  📍 Location

                </p>


                <p className="mt-2 font-semibold">

                  {event?.location ||
                    "No location specified"}

                </p>

              </div>


              {/* ORGANIZATION */}

              <div className="rounded-xl bg-slate-800 p-5">

                <p className="text-sm text-slate-400">

                  🏢 Organization

                </p>


                <p className="mt-2 font-semibold">

                  {event?.organization?.name ||
                    "Organization"}

                </p>

              </div>


            </div>

          </section>


          {/* CREATED BY */}

          <section className="mt-8 border-t border-slate-800 pt-8">

            <h2 className="text-xl font-bold">

              Created By

            </h2>


            <div className="mt-4 rounded-xl bg-slate-800 p-5">

              <p className="font-semibold">

                {event?.createdBy?.name ||
                  "Unknown"}

              </p>


              <p className="mt-1 text-sm text-slate-400">

                {event?.createdBy?.email || ""}

              </p>

            </div>

          </section>


        </div>

      </main>

    </div>

  );

};


export default EventDetails;