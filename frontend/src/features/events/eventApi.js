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