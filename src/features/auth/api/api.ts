import type {
  LoginCredentials,
  LoginResponse,
  RegistrationData,
  RegisterResponse,
} from "@features/auth/types/types";
import { RouterPath } from "@routes/RouterPath";
import { ApiClient } from "@shared/api/services/ApiClient";

const apiClient = new ApiClient();

export const login = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  return apiClient.login(credentials);
};

export const signup = async (
  data: RegistrationData
): Promise<RegisterResponse> => {
  return apiClient.post<RegisterResponse, RegistrationData>(
    RouterPath.REGISTER,
    data
  );
};

export default apiClient;
