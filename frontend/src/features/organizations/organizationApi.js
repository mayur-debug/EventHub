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

export const inviteOrganizationMember =
  async (
    organizationId,
    invitationData
  ) => {
    const response = await api.post(
      `/organizations/${organizationId}/invite`,
      invitationData
    );

    return response.data;
  };


export const getMyInvitations =
  async () => {
    const response = await api.get(
      "/organizations/invitations"
    );

    return response.data;
  };


export const acceptInvitation =
  async (invitationId) => {
    const response = await api.patch(
      `/organizations/invitations/${invitationId}/accept`
    );

    return response.data;
  };


export const rejectInvitation =
  async (invitationId) => {
    const response = await api.patch(
      `/organizations/invitations/${invitationId}/reject`
    );

    return response.data;
  };

  