import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getMyEvents,
} from "../../features/events/eventApi";


const MyEvents = () => {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // =========================
  // FETCH MY EVENTS
  // =========================

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const data =
          await getMyEvents();

        console.log(
          "MY EVENTS:",
          data
        );

        setEvents(
          data.registrations || []
        );

      } catch (error) {
        console.error(
          "GET MY EVENTS ERROR:",
          error
        );

        setError(
          error.response?.data?.message ||
            "Unable to load your events"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyEvents();
  }, []);


  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-white">
        Loading your events...
      </div>
    );
  }


  // =========================
  // PAGE
  // =========================

  return (
    <div className="text-white">

      {/* =========================
          HEADER
      ========================= */}

      <div className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto max-w-7xl px-6 py-8">

          <button
            type="button"
            onClick={() =>
              navigate("/workspace")
            }
            className="mb-4 text-sm text-slate-400 hover:text-white"
          >
            ← Back to Workspace
          </button>

          <h1 className="text-3xl font-bold">
            My Events
          </h1>

          <p className="mt-2 text-slate-400">
            Events you have registered for.
          </p>

        </div>

      </div>


      {/* =========================
          CONTENT
      ========================= */}

      <main className="mx-auto max-w-7xl px-6 py-10">


        {/* ERROR */}

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}


        {/* =========================
            EMPTY STATE
        ========================= */}

        {!error &&
          events.length === 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">

              <div className="text-6xl">
                📅
              </div>

              <h2 className="mt-5 text-2xl font-bold">
                No registered events
              </h2>

              <p className="mx-auto mt-3 max-w-md text-slate-400">
                You haven't registered for any events yet.
                Explore your organizations and find an event
                you'd like to attend.
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate("/organization")
                }
                className="mt-7 rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500"
              >
                Explore Organizations
              </button>

            </div>
          )}


        {/* =========================
            EVENTS
        ========================= */}

        {events.length > 0 && (

          <div>

            {/* SUMMARY */}

            <div className="mb-6 flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-400">
                  Registered Events
                </p>

                <p className="mt-1 text-2xl font-bold">
                  {events.length}
                </p>

              </div>

            </div>


            {/* EVENT CARDS */}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {events.map(
                (registration) => {

                  const event =
                    registration.event;

                  if (!event) {
                    return null;
                  }


                  return (

                    <div
                      key={
                        registration._id
                      }
                      className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-blue-500/50"
                    >

                      {/* TOP */}

                      <div className="flex items-start justify-between gap-4">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
                          📅
                        </div>

                        <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                          Registered
                        </span>

                      </div>


                      {/* NAME */}

                      <h2 className="mt-6 text-xl font-bold">
                        {event.name}
                      </h2>


                      {/* DESCRIPTION */}

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">
                        {event.description ||
                          "No description provided."}
                      </p>


                      {/* DETAILS */}

                      <div className="mt-6 space-y-3 border-t border-slate-800 pt-5">


                        {/* DATE */}

                        <div className="flex gap-3">

                          <span className="text-lg">
                            🗓️
                          </span>

                          <div>

                            <p className="text-xs text-slate-500">
                              Date
                            </p>

                            <p className="mt-1 text-sm font-medium">

                              {new Date(
                                event.startDate
                              ).toLocaleString()}

                            </p>

                          </div>

                        </div>


                        {/* LOCATION */}

                        <div className="flex gap-3">

                          <span className="text-lg">
                            📍
                          </span>

                          <div>

                            <p className="text-xs text-slate-500">
                              Location
                            </p>

                            <p className="mt-1 text-sm font-medium">
                              {event.location ||
                                "No location specified"}
                            </p>

                          </div>

                        </div>


                        {/* ORGANIZATION */}

                        <div className="flex gap-3">

                          <span className="text-lg">
                            🏢
                          </span>

                          <div>

                            <p className="text-xs text-slate-500">
                              Organization
                            </p>

                            <p className="mt-1 text-sm font-medium">

                              {event.organization?.name ||
                                "Organization"}

                            </p>

                          </div>

                        </div>

                      </div>


                      {/* BUTTON */}

                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/organization/${event.organization?._id}/events/${event._id}`
                          )
                        }
                        className="mt-6 w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 font-semibold transition hover:bg-slate-700"
                      >
                        View Event →
                      </button>

                    </div>

                  );

                }
              )}

            </div>

          </div>

        )}

      </main>

    </div>
  );
};


export default MyEvents;