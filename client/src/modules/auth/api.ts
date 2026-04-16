import gymTrackerAxios from "@/core/axios";

export const loginWithEmail = async (email: string) => {
  const response = await gymTrackerAxios.post("/users/login", { email });

  return response.data.data;
};

export const verifyOTP = async (data: { email: string; otp: string }) => {
  const response = await gymTrackerAxios.post("/users/otp", data);

  return response.data.data;
};
