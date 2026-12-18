import { apiRequest } from "../../services/api";
import { IUser } from "../../types";

export const authService = {
  async login(credentials: { email: string; password: string }): Promise<{
    payload: { _id: string; isAdmin: boolean };
  }> {
    return apiRequest("/auth", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  async logout(): Promise<{ message: string }> {
    return apiRequest("/auth/logout", {
      method: "POST",
      skipAuthExpiredEvent: true,
    });
  },

  async getMe(): Promise<IUser> {
    return apiRequest<IUser>("/auth/me", {
      skipAuthExpiredEvent: true,
    });
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    return apiRequest("/auth/me/password", {
      method: "PATCH",
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },
};
