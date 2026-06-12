import axios from "axios";
import { getAuthToken } from "@/utils/auth";

const apiClient = axios.create({
  baseURL: "/api/",
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("خطأ في الطلب:", error);
    return Promise.reject(error);
  }
);

// إضافة interceptor للاستجابات
apiClient.interceptors.response.use(
  (response) => {
    console.log("استجابة من:", response.config.url, response.status);
    return response;
  },
  (error) => {
    console.error("خطأ في الاستجابة:", error);

    if (error.code === "ECONNABORTED") {
      console.error("انتهت مهلة الاتصال");
    } else if (error.response) {
      console.error(
        "خطأ في الخادم:",
        error.response.status,
        error.response.data
      );
    } else if (error.request) {
      console.error("خطأ في الاتصال:", error.request);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
