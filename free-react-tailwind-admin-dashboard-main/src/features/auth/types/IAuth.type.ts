import { UserRole } from "@/constants/roles";

export interface IUser {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole; //'ADMIN' | 'USER' | 'STAFF'
}

// Request body khi login
export interface ISignInRequest {
  email: string;
  password: string;
}

// Response khi login thành công (Nếu BE trả về user info luôn)
export interface ISignInResponse {
  accessToken: string;
  refreshToken: string;
  userId: string;
}