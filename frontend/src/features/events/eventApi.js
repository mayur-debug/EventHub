import api from "../../services/api";


// =========================
// CREATE EVENT
// =========================

export const createEvent = async (
  organizationId,
  data
) => {
  const response = await api.post(
    `/events/organization/${organizationId}`,
    data
  );

  return response.data;
};


// =========================
// GET ORGANIZATION EVENTS
// =========================

export const getOrganizationEvents =
  async (organizationId) => {
    const response = await api.get(
      `/events/organization/${organizationId}`
    );

    return response.data;
  };


// =========================
// GET SINGLE EVENT
// =========================

export const getEventById =
  async (eventId) => {
    const response = await api.get(
      `/events/${eventId}`
    );

    return response.data;
  };

  // =========================
// UPDATE EVENT
// =========================

export const updateEvent = async (
  eventId,
  data
) => {
  const response = await api.put(
    `/events/${eventId}`,
    data
  );
  
  return response.data;
};


// =========================
// DELETE EVENT
// =========================
export const deleteEvent = async (eventId) => {
  const response = await api.delete(
    `/events/${eventId}`
  );

  return response.data;
};

// =========================
// REGISTER FOR EVENT
// =========================

export const registerForEvent =
  async (eventId) => {
    const response = await api.post(
      `/events/${eventId}/register`
    );

    return response.data;
  };

  // =========================
// CANCEL REGISTRATION
// =========================

export const cancelRegistration =
  async (eventId) => {
    const response = await api.delete(
      `/events/${eventId}/register`
    );

    return response.data;
  };

// =========================
// CHECK MY REGISTRATION
// =========================

export const getMyRegistration = async (
  eventId
) => {
  const response = await api.get(
    `/events/${eventId}/registration`
  );

  return response.data;
};

// =========================
// GET EVENT PARTICIPANTS
// =========================

export const getEventParticipants = async (
  eventId
) => {
  const response = await api.get(
    `/events/${eventId}/participants`
  );

  return response.data;
};

// =========================
// GET MY REGISTERED EVENTS
// =========================

export const getMyEvents = async () => {
  const response = await api.get(
    "/my-events"
  );

  return response.data;
};