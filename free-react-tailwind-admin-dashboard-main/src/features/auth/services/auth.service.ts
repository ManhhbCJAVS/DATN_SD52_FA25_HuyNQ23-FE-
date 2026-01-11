import axiosInstance from '@/configs/axios.config';
import { PATH } from '@/routers/routePaths';
import { IApiResponse } from '@/types';
import { ISignInRequest, ISignInResponse, IUser } from '../types/IAuth.type';

export const authService = {
  // Login: Gửi user/pass -> Nhận về User Info (Cookie tự lưu)
  login: async (data: ISignInRequest): Promise<IApiResponse<ISignInResponse>> => {
    return axiosInstance.post<IApiResponse<ISignInResponse>>(
      PATH.AUTH.LOGIN,
      data
    );
  },

  // Get Me: Lấy thông tin user hiện tại (Check session)
  getMe: async (id: string | number): Promise<IApiResponse<IUser>> => {
    // /api/users?id=123...
    return axiosInstance.get<IApiResponse<IUser>>(PATH.AUTH.GET_ME, { params: { id } });
  },

  // Logout: Gọi để BE xóa Cookie
  logout: async (): Promise<IApiResponse<void>> => {
    return axiosInstance.post<IApiResponse<void>>(PATH.AUTH.LOGOUT);
  },
};