import { ApiClient } from '../utils/api.client';
import { LoginRequest, LoginResponse, User } from '../types/api.types';

export class AuthService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.apiClient.post<LoginResponse>('/login.php', credentials);
    
    // Check if login was successful
    if (!response.success || !response.data) {
      throw new Error(response.message || 'Login failed');
    }
    
    return response.data;
  }

  async logout(): Promise<void> {
    await this.apiClient.post('/auth/logout');
  }

  async refreshToken(): Promise<LoginResponse> {
    const response = await this.apiClient.post<LoginResponse>('/auth/refresh');
    return response.data;
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.apiClient.get<User>('/auth/me');
    return response.data;
  }

  async changePassword(oldPassword: string, newPassword: string): Promise<void> {
    await this.apiClient.post('/auth/change-password', {
      oldPassword,
      newPassword,
    });
  }

  async resetPassword(email: string): Promise<void> {
    await this.apiClient.post('/auth/reset-password', { email });
  }

  async verifyEmail(token: string): Promise<void> {
    await this.apiClient.post('/auth/verify-email', { token });
  }
}
