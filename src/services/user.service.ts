import { ApiClient } from '../utils/api.client';
import { User, CreateUserRequest, UpdateUserRequest } from '../types/api.types';

export class UserService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async getUsers(): Promise<User[]> {
    const response = await this.apiClient.get<User[]>('/users');
    return response.data;
  }

  async getUserById(id: number): Promise<User> {
    const response = await this.apiClient.get<User>(`/users/${id}`);
    return response.data;
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    const response = await this.apiClient.post<User>('/users', userData);
    return response.data;
  }

  async updateUser(id: number, userData: UpdateUserRequest): Promise<User> {
    const response = await this.apiClient.put<User>(`/users/${id}`, userData);
    return response.data;
  }

  async deleteUser(id: number): Promise<void> {
    await this.apiClient.delete(`/users/${id}`);
  }

  async searchUsers(query: string): Promise<User[]> {
    const response = await this.apiClient.get<User[]>(`/users/search?q=${query}`);
    return response.data;
  }

  async getUsersByRole(role: string): Promise<User[]> {
    const response = await this.apiClient.get<User[]>(`/users?role=${role}`);
    return response.data;
  }
}
