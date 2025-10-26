import { APIRequestContext, APIResponse } from '@playwright/test';
import { ApiResponse, ApiError } from '../types/api.types';

export class ApiClient {
  private request: APIRequestContext;
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor(request: APIRequestContext, baseUrl: string) {
    this.request = request;
    this.baseUrl = baseUrl;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
  }

  private async handleResponse<T>(response: APIResponse): Promise<ApiResponse<T>> {
    const data = await response.json().catch(() => null);
    
    return {
      data,
      status: response.status(),
      statusText: response.statusText(),
      headers: response.headers(),
      success: response.ok(),
      message: data?.message,
    };
  }

  async get<T>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    const response = await this.request.get(`${this.baseUrl}${endpoint}`, {
      headers: { ...this.defaultHeaders, ...headers },
    });
    return this.handleResponse<T>(response);
  }

  async post<T>(endpoint: string, data?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    const response = await this.request.post(`${this.baseUrl}${endpoint}`, {
      data,
      headers: { ...this.defaultHeaders, ...headers },
    });
    return this.handleResponse<T>(response);
  }

  async put<T>(endpoint: string, data?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    const response = await this.request.put(`${this.baseUrl}${endpoint}`, {
      data,
      headers: { ...this.defaultHeaders, ...headers },
    });
    return this.handleResponse<T>(response);
  }

  async delete<T>(endpoint: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    const response = await this.request.delete(`${this.baseUrl}${endpoint}`, {
      headers: { ...this.defaultHeaders, ...headers },
    });
    return this.handleResponse<T>(response);
  }

  async patch<T>(endpoint: string, data?: any, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    const response = await this.request.patch(`${this.baseUrl}${endpoint}`, {
      data,
      headers: { ...this.defaultHeaders, ...headers },
    });
    return this.handleResponse<T>(response);
  }

  setAuthToken(token: string): void {
    this.defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  removeAuthToken(): void {
    delete this.defaultHeaders['Authorization'];
  }
}
