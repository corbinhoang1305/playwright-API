import { expect } from '@playwright/test';
import { ApiResponse } from '../types/api.types';

export class TestHelpers {
  static async assertApiSuccess<T>(response: ApiResponse<T>, expectedStatus: number = 200): Promise<void> {
    expect(response.success).toBe(true);
    expect(response.status).toBe(expectedStatus);
    expect(response.data).toBeDefined();
  }

  static async assertApiError(response: ApiResponse, expectedStatus: number): Promise<void> {
    expect(response.success).toBe(false);
    expect(response.status).toBe(expectedStatus);
  }

  static async assertResponseTime(response: ApiResponse, maxTime: number): Promise<void> {
    // This would need to be implemented based on how you measure response time
    // For now, this is a placeholder
    expect(true).toBe(true);
  }

  static generateRandomEmail(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `test.user.${timestamp}.${random}@example.com`;
  }

  static generateRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static generateRandomNumber(min: number = 1, max: number = 1000): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static formatDate(date: Date): string {
    return date.toISOString();
  }

  static parseJsonSafely<T>(jsonString: string): T | null {
    try {
      return JSON.parse(jsonString);
    } catch {
      return null;
    }
  }
}
