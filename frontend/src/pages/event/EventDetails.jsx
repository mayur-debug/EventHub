import { useEffect, useState } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getEventById,
  deleteEvent,
  registerForEvent,
  cancelRegistration,
  getMyRegistration,
  getEventParticipants,
} from "../../features/events/eventApi";


const EventDetails = () => {

  const navigate = useNavigate();

  const {
    organizationId,
    eventId,
  } = useParams();


  // =========================
  // EVENT STATE
  // =========================

  const [event, setEvent] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  // =========================
  // DELETE STATE
  // =========================

  const [deleting, setDeleting] =
    useState(false);

  const [deleteError, setDeleteError] =
    useState("");


  // =========================
  // REGISTRATION STATE
  // =========================

  const [registered, setRegistered] =
    useState(false);

  const [registering, setRegistering] =
    useState(false);

  const [registrationMessage, setRegistrationMessage] =
    useState("");

const [participantCount, setParticipantCount] =
  useState(0);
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
        const participants =
  await getEventParticipants(eventId);

setParticipantCount(
  participants.totalParticipants ||
  participants.participants?.length ||
  0
);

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
  // CHECK REGISTRATION
  // =========================

  useEffect(() => {

    const checkUserRegistration =
      async () => {

        try {

          const data =
            await getMyRegistration(
              eventId
            );

          setRegistered(
            data.registered
          );

        } catch (error) {

          console.error(
            "CHECK REGISTRATION ERROR:",
            error
          );

          setRegistered(false);

        }

      };


    if (eventId) {
      checkUserRegistration();
    }

  }, [eventId]);


  // =========================
  // REGISTER
  // =========================

  const handleRegister =
    async () => {

      try {

        setRegistering(true);

        setRegistrationMessage("");


        const data =
          await registerForEvent(
            eventId
          );


        console.log(
          "REGISTRATION:",
          data
        );


        setRegistered(true);

        setParticipantCount(
  (current) => current + 1
);


        setRegistrationMessage(
          "You are successfully registered for this event."
        );


      } catch (error) {

        console.error(
          "REGISTER EVENT ERROR:",
          error
        );


        setRegistrationMessage(
          error.response?.data?.message ||
          "Unable to register for event"
        );

      } finally {

        setRegistering(false);

      }

    };


  // =========================
  // CANCEL REGISTRATION
  // =========================

  const handleCancelRegistration =
    async () => {

      try {

        setRegistering(true);

        setRegistrationMessage("");


        const data =
          await cancelRegistration(
            eventId
          );


        console.log(
          "REGISTRATION CANCELLED:",
          data
        );


        setRegistered(false);

        setParticipantCount(
  (current) => Math.max(0, current - 1)
);


        setRegistrationMessage(
          "Your registration has been cancelled."
        );


      } catch (error) {

        console.error(
          "CANCEL REGISTRATION ERROR:",
          error
        );


        setRegistrationMessage(
          error.response?.data?.message ||
          "Unable to cancel registration"
        );

      } finally {

        setRegistering(false);

      }

    };


  // =========================
  // DELETE EVENT
  // =========================

  const handleDelete =
    async () => {

      const confirmed =
        window.confirm(
          "Are you sure you want to delete this event? This action cannot be undone."
        );


      if (!confirmed) {
        return;
      }


      try {

        setDeleting(true);

        setDeleteError("");


        await deleteEvent(eventId);


        navigate(
          `/organization/${organizationId}/events`
        );


      } catch (error) {

        console.error(
          "DELETE EVENT ERROR:",
          error
        );


        setDeleteError(
          error.response?.data?.message ||
          "Unable to delete event"
        );

      } finally {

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
          type="button"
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


  if (!event) {
    return null;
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

        <div className="mx-auto max-w-5xl px-6 py-8">


          {/* BACK */}

          <button
            type="button"
            onClick={() =>
              navigate(
                `/organization/${organizationId}/events`
              )
            }
            className="mb-5 text-sm text-slate-400 hover:text-white"
          >
            ← Back to Events
          </button>


          {/* TITLE + ACTIONS */}

          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">


            {/* TITLE */}

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-2xl">
                📅
              </div>


              <div>

                <h1 className="text-3xl font-bold">
                  {event.name}
                </h1>

                <p className="mt-1 text-slate-400">
                  Event Details
                </p>

              </div>

            </div>


            {/* EVENT MANAGEMENT */}

            <div className="flex flex-wrap gap-3">


              {/* EDIT */}

              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/organization/${organizationId}/events/${eventId}/edit`
                  )
                }
                disabled={deleting}
                className="rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500 disabled:opacity-50"
              >
                ✏️ Edit Event
              </button>


              {/* DELETE */}

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-lg border border-red-500/30 bg-red-500/10 px-5 py-3 font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleting
                  ? "Deleting..."
                  : "🗑 Delete Event"}
              </button>

            </div>

          </div>


          {/* DELETE ERROR */}

          {deleteError && (
            <div className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {deleteError}
            </div>
          )}

        </div>

      </div>


      {/* =========================
          CONTENT
      ========================= */}

      <main className="mx-auto max-w-5xl px-6 py-10">


        {/* GENERAL ERROR */}

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}


        <div className="grid gap-8 lg:grid-cols-3">


          {/* =========================
              MAIN
          ========================= */}

          <div className="space-y-8 lg:col-span-2">


            {/* DESCRIPTION */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

              <h2 className="text-xl font-bold">
                About this Event
              </h2>


              <p className="mt-4 leading-7 text-slate-400">
                {event.description ||
                  "No description has been provided for this event."}
              </p>

            </div>


            {/* EVENT INFORMATION */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

              <h2 className="text-xl font-bold">
                Event Information
              </h2>


              <div className="mt-6 grid gap-5 md:grid-cols-2">


                {/* START */}

                <div className="rounded-xl bg-slate-800 p-5">

                  <p className="text-sm text-slate-400">
                    📅 Start Date
                  </p>

                  <p className="mt-2 font-semibold">
                    {new Date(
                      event.startDate
                    ).toLocaleString()}
                  </p>

                </div>


                {/* END */}

                <div className="rounded-xl bg-slate-800 p-5">

                  <p className="text-sm text-slate-400">
                    🏁 End Date
                  </p>

                  <p className="mt-2 font-semibold">
                    {new Date(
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
                    {event.location ||
                      "No location specified"}
                  </p>

                </div>


                {/* ORGANIZATION */}

                <div className="rounded-xl bg-slate-800 p-5">

                  <p className="text-sm text-slate-400">
                    🏢 Organization
                  </p>

                  <p className="mt-2 font-semibold">
                    {event.organization?.name ||
                      "Organization"}
                  </p>

                </div>

              </div>

            </div>


            {/* CREATED BY */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

              <h2 className="text-xl font-bold">
                Created By
              </h2>


              <div className="mt-5 rounded-xl bg-slate-800 p-5">

                <p className="font-semibold">

                  {event.createdBy?.firstName
                    ? `${event.createdBy.firstName} ${event.createdBy.lastName || ""}`
                    : event.createdBy?.name ||
                      "Unknown"}

                </p>


                <p className="mt-1 text-sm text-slate-400">
                  {event.createdBy?.email || ""}
                </p>

              </div>

            </div>

          </div>


          {/* =========================
              SIDEBAR
          ========================= */}

          <div>


            {/* =========================
                REGISTRATION
            ========================= */}

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

              <h2 className="text-lg font-bold">
                Event Registration
              </h2>


              <p className="mt-2 text-sm text-slate-400">
                Register to attend this event.
              </p>
              <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-800 p-4">

  <div className="flex items-center gap-3">

    <div className="text-2xl">
      👥
    </div>

    <div>

      <p className="font-semibold">
        {participantCount} Participants
      </p>

      <p className="text-xs text-slate-400">
        Currently registered
      </p>

    </div>

  </div>

</div>


              {/* REGISTRATION MESSAGE */}

              {registrationMessage && (
                <div
                  className={`mt-4 rounded-lg border p-3 text-sm ${
                    registered
                      ? "border-green-500/30 bg-green-500/10 text-green-400"
                      : "border-slate-700 bg-slate-800 text-slate-300"
                  }`}
                >
                  {registrationMessage}
                </div>
              )}


              {/* REGISTERED */}

              {registered ? (

                <div className="mt-4 rounded-xl border border-green-500/30 bg-green-500/10 p-5">

                  <div className="text-center">

                    <div className="text-3xl">
                      ✅
                    </div>

                    <p className="mt-2 font-semibold text-green-400">
                      You're registered!
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      You are registered for this event.
                    </p>

                  </div>


                  {/* CANCEL */}

                  <button
                    type="button"
                    onClick={
                      handleCancelRegistration
                    }
                    disabled={registering}
                    className="mt-5 w-full rounded-lg border border-red-500/40 bg-red-500/10 px-5 py-3 font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {registering
                      ? "Cancelling..."
                      : "Cancel Registration"}
                  </button>

                </div>

              ) : (

                /* REGISTER */

                <button
                  type="button"
                  onClick={handleRegister}
                  disabled={registering}
                  className="mt-4 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {registering
                    ? "Registering..."
                    : "Register for Event"}
                </button>

              )}

            </div>


            {/* =========================
                PARTICIPANTS
            ========================= */}

            <button
              type="button"
              onClick={() =>
                navigate(
                  `/organization/${organizationId}/events/${eventId}/participants`
                )
              }
              className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-800 px-5 py-3 font-semibold transition hover:bg-slate-700"
            >
              👥 View Participants
            </button>


            {/* =========================
                ORGANIZATION
            ========================= */}

            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">

              <p className="text-sm text-slate-500">
                Organized by
              </p>


              <p className="mt-2 text-lg font-semibold">
                {event.organization?.name ||
                  "Organization"}
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};


export default EventDetails;