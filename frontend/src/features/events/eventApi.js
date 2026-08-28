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
// GET ALL ORGANIZATION EVENTS
// =========================

export const getOrganizationEvents = async (
  organizationId
) => {
  const response = await api.get(
    `/events/organization/${organizationId}`
  );

  return response.data;
};


// =========================
// GET SINGLE EVENT
// =========================

export const getEventById = async (
  eventId
) => {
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

export const deleteEvent = async (
  eventId
) => {
  const response = await api.delete(
    `/events/${eventId}`
  );

  return response.data;
};