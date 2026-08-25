import api from "../../services/api";

export const createOrganization = async (
  organizationData
) => {
  const response = await api.post(
    "/organizations",
    organizationData
  );

  return response.data;
};

export const getMyOrganizations = async () => {
  const response = await api.get(
    "/organizations/my"
  );

  return response.data;
};

export const getOrganizationById = async (
  organizationId
) => {
  const response = await api.get(
    `/organizations/${organizationId}`
  );

  return response.data;
};

export const getOrganizationMembers = async (
  organizationId
) => {
  const response = await api.get(
    `/organizations/${organizationId}/members`
  );

  return response.data;
};