import axios from "axios";
import * as SecureStore from "expo-secure-store";

const gymTrackerAxios = axios.create({
  baseURL: "http://192.168.0.103:4000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

gymTrackerAxios.interceptors.request.use(async (config) => {
  try {
    const token = await SecureStore.getItemAsync("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.error("Error retrieving token:", error);
  }

  return config;
});

export default gymTrackerAxios;
