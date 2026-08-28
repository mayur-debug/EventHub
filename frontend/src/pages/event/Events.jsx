import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getOrganizationEvents,
} from "../../features/events/eventApi";


const Events = () => {
  const navigate = useNavigate();

  const { organizationId } = useParams();

  const [events, setEvents] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  useEffect(() => {

    const fetchEvents = async () => {
      try {

        setLoading(true);

        setError("");

        const data =
          await getOrganizationEvents(
            organizationId
          );

        console.log(
          "EVENTS:",
          data
        );

        setEvents(
          data.events || []
        );

      } catch (error) {

        console.error(
          "GET EVENTS ERROR:",
          error
        );

        setError(
          error.response?.data?.message ||
          "Unable to load events"
        );

      } finally {

        setLoading(false);

      }
    };


    if (organizationId) {
      fetchEvents();
    }

  }, [organizationId]);


  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-white">
        Loading events...
      </div>
    );
  }


  return (
    <div className="text-white">

      {/* HEADER */}

      <div className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}`
                )
              }
              className="mb-3 text-sm text-slate-400 hover:text-white"
            >
              ← Back to Organization
            </button>

            <h1 className="text-3xl font-bold">
              Events
            </h1>

            <p className="mt-2 text-slate-400">
              Manage events for your organization.
            </p>

          </div>


          <button
            onClick={() =>
              navigate(
                `/organization/${organizationId}/events/create`
              )
            }
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
          >
            + Create Event
          </button>

        </div>

      </div>


      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* ERROR */}

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-400">

            {error}

          </div>
        )}


        {/* NO EVENTS */}

        {events.length === 0 ? (

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-12 text-center">

            <div className="text-5xl">
              📅
            </div>

            <h2 className="mt-5 text-xl font-bold">
              No events yet
            </h2>

            <p className="mt-2 text-slate-400">
              Create your first event for this organization.
            </p>

            <button
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/events/create`
                )
              }
              className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
            >
              Create Event
            </button>

          </div>

        ) : (

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {events.map((event) => (

             <div
  key={event._id}
  onClick={() =>
    navigate(
      `/organization/${organizationId}/events/${event._id}`
    )
  }
  className="cursor-pointer rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-blue-500 hover:bg-slate-800"
>

                <div className="flex items-start justify-between gap-4">

                  <div>

                    <h2 className="text-xl font-bold">

                      {event.name}

                    </h2>

                    <p className="mt-2 text-sm text-slate-400">

                      {event.description ||
                        "No description provided."}

                    </p>

                  </div>

                  <div className="text-2xl">
                    📅
                  </div>

                </div>


                <div className="mt-6 space-y-3 border-t border-slate-800 pt-4 text-sm">

                  <div>

                    <span className="text-slate-500">
                      Start:
                    </span>

                    <p className="mt-1">

                      {new Date(
                        event.startDate
                      ).toLocaleString()}

                    </p>

                  </div>


                  <div>

                    <span className="text-slate-500">
                      End:
                    </span>

                    <p className="mt-1">

                      {new Date(
                        event.endDate
                      ).toLocaleString()}

                    </p>

                  </div>


                  {event.location && (

                    <div>

                      <span className="text-slate-500">
                        Location:
                      </span>

                      <p className="mt-1">
                        📍 {event.location}
                      </p>

                    </div>

                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
};


export default Events;