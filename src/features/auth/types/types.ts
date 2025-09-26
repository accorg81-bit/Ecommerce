export interface StoreDetail {
  id: string;
  name: string;
  domain: string;
}

export interface UserDetail {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  date_of_birth: string | null;
  is_customer: boolean;
  is_active: boolean;
  is_staff: boolean;
  is_superuser: boolean;
  last_login: string;
  date_joined: string;
  store: StoreDetail;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  responseCode: string;
  responseMessage: string;
  token?: string;
  user?: UserDetail;
  errors?: string[];
}

export interface RegistrationData {
  storeName: string;
  domainName: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  email: string;
  isStaff?: boolean;
  dateJoined: string;
  phoneNumber: string;
  dateOfBirth: string;
  isCustomer?: boolean;
}

export interface RegisterResponse {
  responseCode: string;
  responseMessage: string;
  errors?: string[];
  data?: RegistrationData;
}