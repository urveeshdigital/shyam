import api from "./api";

/**
 * Get Logged-in User Profile
 * GET /api/profile/me
 */


/**
 * Complete User Profile
 * POST /api/profile/me
 */

export const getProfile = async () => {
  const { data } = await api.get("/api/profile/me");
  return data;
};

export const completeProfile = async (profileData) => {
  const { data } = await api.post(
    "/api/profile/me",
    profileData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};

export const updateProfile = async (profileData) => {
  const { data } = await api.patch(
    "/api/profile/me",
    profileData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return data;
};