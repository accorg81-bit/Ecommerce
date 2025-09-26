import type {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import axios from "axios";
import type { IApiClient } from "@shared/api/interfaces/IApiClient";

interface ApiErrorResponse {
  responseCode: string;
  responseMessage: string;
  errors?: string[];
}

export class ApiClient implements IApiClient {
  private api: AxiosInstance;

  constructor(baseUrl: string = import.meta.env.VITE_API_BASE_URL) {
    this.api = axios.create({
      baseURL: baseUrl,
      timeout: 5000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.api.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: AxiosError<ApiErrorResponse>) => {
        const errorResponse: ApiErrorResponse = error.response?.data || {
          responseCode: "500",
          responseMessage: "An unexpected error occurred",
        };
        return Promise.reject(errorResponse);
      }
    );
  }

  private getAuthHeaders(token: string | null): Record<string, string> {
    const headers: Record<string, string> = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
  }

  async get<T>(endpoint: string, config: AxiosRequestConfig = {}): Promise<T> {
    const token = sessionStorage.getItem("token");
    return this.api
      .get<T>(endpoint, {
        ...config,
        headers: { ...this.getAuthHeaders(token), ...config.headers },
      })
      .then((response: AxiosResponse<T>) => response.data);
  }

  async post<T, U>(
    endpoint: string,
    body: U,
    config: AxiosRequestConfig = {}
  ): Promise<T> {
    const token = sessionStorage.getItem("token");
    return this.api
      .post<T>(endpoint, body, {
        ...config,
        headers: { ...this.getAuthHeaders(token), ...config.headers },
      })
      .then((response: AxiosResponse<T>) => response.data);
  }

  async put<T, U>(
    endpoint: string,
    body: U,
    config: AxiosRequestConfig = {}
  ): Promise<T> {
    const token = sessionStorage.getItem("token");
    return this.api
      .put<T>(endpoint, body, {
        ...config,
        headers: { ...this.getAuthHeaders(token), ...config.headers },
      })
      .then((response: AxiosResponse<T>) => response.data);
  }

  async patch<T, U>(
    endpoint: string,
    body: U,
    config: AxiosRequestConfig = {}
  ): Promise<T> {
    const token = sessionStorage.getItem("token");
    return this.api
      .patch<T>(endpoint, body, {
        ...config,
        headers: { ...this.getAuthHeaders(token), ...config.headers },
      })
      .then((response: AxiosResponse<T>) => response.data);
  }

  async delete<T>(
    endpoint: string,
    config: AxiosRequestConfig = {}
  ): Promise<T> {
    const token = sessionStorage.getItem("token");
    return this.api
      .delete<T>(endpoint, {
        ...config,
        headers: { ...this.getAuthHeaders(token), ...config.headers },
      })
      .then((response: AxiosResponse<T>) => response.data);
  }

  async login(credentials: {
    username: string;
    password: string;
  }): Promise<any> {
    const authString = btoa(`${credentials.username}:${credentials.password}`);
    return this.api
      .post(
        "/login",
        {},
        {
          headers: {
            Authorization: `Basic ${authString}`,
          },
        }
      )
      .then((response: AxiosResponse) => response.data);
  }

  async postBase64<T>(
    endpoint: string,
    base64Field: string,
    base64: string,
    additionalData: Record<string, any> = {},
    config: AxiosRequestConfig = {}
  ): Promise<T> {
    const body = { ...additionalData, [base64Field]: base64 };
    return this.post<T, typeof body>(endpoint, body, config);
  }
}
