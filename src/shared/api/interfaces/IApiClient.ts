import type { AxiosRequestConfig } from "axios";

export interface IApiClient {
  get<T>(endpoint: string, config?: object): Promise<T>;
  post<T, U>(endpoint: string, body: U, config?: object): Promise<T>;
  put<T, U>(endpoint: string, body: U, config?: object): Promise<T>;
  patch<T, U>(endpoint: string, body: U, config?: object): Promise<T>;
  delete<T>(endpoint: string, config?: object): Promise<T>;
  postBase64<T>(
    endpoint: string,
    base64Field: string,
    base64: string,
    additionalData?: Record<string, any>,
    config?: AxiosRequestConfig
  ): Promise<T>;
}
