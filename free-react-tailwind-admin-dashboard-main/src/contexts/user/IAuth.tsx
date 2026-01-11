export interface LoginRequest {
  email: string;
  password: string;
}

export interface Staff {
  id: number;
  fullName: string;
  email: string;
  role: string;
  avatar?: string;
}

// export interface LoginResponse {
//   accessToken: string;
//   refreshToken: string;
//   user: User;
// }


