import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getEventById,
  getEventParticipants,
} from "../../features/events/eventApi";


const EventParticipants = () => {
  const navigate = useNavigate();

  const {
    organizationId,
    eventId,
  } = useParams();


  const [event, setEvent] = useState(null);

  const [participants, setParticipants] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  // =========================
  // FETCH EVENT + PARTICIPANTS
  // =========================

  useEffect(() => {

    const fetchData = async () => {

      try {

        setLoading(true);
        setError("");


        const [
          eventData,
          participantData,
        ] = await Promise.all([
          getEventById(eventId),
          getEventParticipants(eventId),
        ]);


        setEvent(
          eventData.event
        );


        setParticipants(
          participantData.participants || []
        );


      } catch (error) {

        console.error(
          "GET PARTICIPANTS ERROR:",
          error
        );


        setError(
          error.response?.data?.message ||
          "Unable to load participants"
        );


      } finally {

        setLoading(false);

      }

    };


    if (eventId) {
      fetchData();
    }

  }, [eventId]);


  // =========================
  // LOADING
  // =========================

  if (loading) {

    return (
      <div className="flex items-center justify-center py-20 text-white">
        Loading participants...
      </div>
    );

  }


  // =========================
  // ERROR
  // =========================

  if (error) {

    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center text-white">

        <div className="rounded-2xl border border-red-500/30 bg-slate-900 p-8">

          <div className="text-4xl">
            ⚠️
          </div>

          <h1 className="mt-4 text-xl font-bold text-red-400">
            Unable to Load Participants
          </h1>

          <p className="mt-3 text-slate-400">
            {error}
          </p>


          <button
            type="button"
            onClick={() =>
              navigate(
                `/organization/${organizationId}/events/${eventId}`
              )
            }
            className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500"
          >
            Back to Event
          </button>

        </div>

      </div>
    );

  }


  return (
    <div className="text-white">


      {/* =========================
          HEADER
      ========================= */}

      <div className="border-b border-slate-800 bg-slate-900">

        <div className="mx-auto max-w-6xl px-6 py-8">


          <button
            type="button"
            onClick={() =>
              navigate(
                `/organization/${organizationId}/events/${eventId}`
              )
            }
            className="mb-5 text-sm text-slate-400 hover:text-white"
          >
            ← Back to Event
          </button>


          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">


            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-2xl">
                👥
              </div>


              <div>

                <h1 className="text-3xl font-bold">
                  Participants
                </h1>

                <p className="mt-1 text-slate-400">
                  {event?.name || "Event"}
                </p>

              </div>

            </div>


            {/* TOTAL */}

            <div className="rounded-xl border border-slate-800 bg-slate-800 px-6 py-4">

              <p className="text-sm text-slate-400">
                Total Participants
              </p>

              <p className="mt-1 text-3xl font-bold">
                {participants.length}
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =========================
          CONTENT
      ========================= */}

      <main className="mx-auto max-w-6xl px-6 py-10">


        {participants.length === 0 ? (

          /* =========================
             NO PARTICIPANTS
          ========================= */

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">

            <div className="text-5xl">
              👥
            </div>


            <h2 className="mt-5 text-xl font-bold">
              No participants yet
            </h2>


            <p className="mx-auto mt-2 max-w-md text-slate-400">
              Nobody has registered for this event yet.
              Participants will appear here when they register.
            </p>


            <button
              type="button"
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/events/${eventId}`
                )
              }
              className="mt-6 rounded-lg border border-slate-700 bg-slate-800 px-5 py-3 font-semibold hover:bg-slate-700"
            >
              Back to Event
            </button>

          </div>

        ) : (

          /* =========================
             PARTICIPANTS LIST
          ========================= */

          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">


            {/* TABLE HEADER */}

            <div className="border-b border-slate-800 px-6 py-5">

              <h2 className="text-lg font-bold">
                Registered Participants
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                People currently registered for this event.
              </p>

            </div>


            {/* TABLE */}

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-800/60">

                  <tr>

                    <th className="px-6 py-4 text-left text-sm font-medium text-slate-400">
                      Participant
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-medium text-slate-400">
                      Email
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-medium text-slate-400">
                      Registration Date
                    </th>

                    <th className="px-6 py-4 text-left text-sm font-medium text-slate-400">
                      Status
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {participants.map(
                    (registration) => {

                      const user =
                        registration.user;


                      const fullName =
                        `${user?.firstName || ""} ${
                          user?.lastName || ""
                        }`.trim();


                      return (

                        <tr
                          key={registration._id}
                          className="border-t border-slate-800 transition hover:bg-slate-800/40"
                        >

                          {/* PARTICIPANT */}

                          <td className="px-6 py-5">

                            <div className="flex items-center gap-3">

                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold">

                                {(
                                  user?.firstName ||
                                  user?.email ||
                                  "U"
                                )
                                  .charAt(0)
                                  .toUpperCase()}

                              </div>


                              <div>

                                <p className="font-semibold">
                                  {fullName ||
                                    "Unknown User"}
                                </p>

                              </div>

                            </div>

                          </td>


                          {/* EMAIL */}

                          <td className="px-6 py-5 text-slate-400">

                            {user?.email ||
                              "No email"}

                          </td>


                          {/* DATE */}

                          <td className="px-6 py-5 text-slate-400">

                            {registration.createdAt
                              ? new Date(
                                  registration.createdAt
                                ).toLocaleString()
                              : "Unknown"}

                          </td>


                          {/* STATUS */}

                          <td className="px-6 py-5">

                            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">

                              Registered

                            </span>

                          </td>

                        </tr>

                      );

                    }
                  )}

                </tbody>

              </table>

            </div>

          </div>

        )}

      </main>

    </div>
  );
};


export default EventParticipants;