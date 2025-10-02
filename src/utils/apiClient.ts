import axios, {
  // AxiosInstance,
  // AxiosRequestConfig,
  AxiosResponse,
  // AxiosError,
} from "axios";
import { env } from "@/config/env";
import { getAuthorizationHeader } from "@/utils/contextStore";
// import { logger } from "@/config/logger";

interface RequestProps {
  method: "get" | "post" | "put" | "patch" | "delete";
  url?: string;
  data?: any;
  headers?: any;
  [propsName: string]: any;
}
export interface ApiResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: any;
}

export interface ApiError {
  message: string;
  status?: number;
  data?: any;
  isAxiosError: boolean;
}

const request = axios.create({
  baseURL: env.API_SERVICE_ENDPOINT,
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
  },
});
request.interceptors.request.use(
  (config: any) => {
    // Debug logging
    const authHeader = getAuthorizationHeader();

    return {
      ...config,
      headers: {
        ...config?.headers,
        ...(authHeader && { Authorization: authHeader }),
      },
    };
  },
  function (error) {
    return Promise.reject(error);
  }
);

request.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log("Response:", {
      data: response?.data,
      status: response?.status,
      statusText: response?.statusText,
      headers: response?.headers,
      config: response?.config,
    });
    return {
      data: response?.data,
      status: response?.status,
      statusText: response?.statusText,
      headers: response?.headers,
      config: response?.config,
    };
  },
  (error) => {
    console.log("Error:", {
      message: error.response?.data?.message || error.message,
      status: error.response?.status,
      data: error.response?.data,
      isAxiosError: true,
    });
    if (axios.isAxiosError(error)) {
      return Promise.reject({
        message: error.response?.data?.message || error.message,
        status: error.response?.status,
        data: error.response?.data,
        isAxiosError: true,
      });
    }
    return Promise.reject({
      message: "An unexpected error occurred",
      isAxiosError: false,
    });
  }
);

const ApiClient = (options: RequestProps) => {
  console.log("Request config:", {
    baseURL: env.API_SERVICE_ENDPOINT,
    ...options,
    headers: {
      ...options.headers,
    },
  });
  return request({
    baseURL: env.API_SERVICE_ENDPOINT,
    ...options,
    headers: {
      ...options.headers,
    },
  });
};

export default ApiClient;
