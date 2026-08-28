import api from "../../services/api";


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


export const getOrganizationEvents = async (
  organizationId
) => {
  const response = await api.get(
    `/events/organization/${organizationId}`
  );

  return response.data;
};