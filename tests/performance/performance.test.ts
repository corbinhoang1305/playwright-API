import { test, expect } from '../fixtures/api.fixtures';
import { testUsers } from '../fixtures/test-data';

test.describe('Performance Tests', () => {
  let authToken: string;

  test.beforeAll(async ({ authService }) => {
    const loginResponse = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    authToken = loginResponse.token;
  });

  test('API response time should be under 2 seconds @performance', async ({ apiClient }) => {
    const startTime = Date.now();
    
    const response = await apiClient.get('/health');
    
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    expect(response.success).toBe(true);
    expect(responseTime).toBeLessThan(2000); // 2 seconds
  });

  test('Login response time should be under 3 seconds @performance', async ({ authService }) => {
    const startTime = Date.now();
    
    const response = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    expect(response.token).toBeDefined();
    expect(responseTime).toBeLessThan(3000); // 3 seconds
  });

  test('Users list response time should be under 5 seconds @performance', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const startTime = Date.now();
    
    const users = await userService.getUsers();
    
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    expect(Array.isArray(users)).toBe(true);
    expect(responseTime).toBeLessThan(5000); // 5 seconds
  });

  test('Products list response time should be under 5 seconds @performance', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const startTime = Date.now();
    
    const products = await productService.getProducts();
    
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    expect(Array.isArray(products)).toBe(true);
    expect(responseTime).toBeLessThan(5000); // 5 seconds
  });

  test('Concurrent requests should handle load @performance', async ({ apiClient }) => {
    const promises = Array.from({ length: 10 }, () => 
      apiClient.get('/health')
    );
    
    const startTime = Date.now();
    const responses = await Promise.all(promises);
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    
    responses.forEach(response => {
      expect(response.success).toBe(true);
    });
    
    expect(totalTime).toBeLessThan(10000); // 10 seconds for 10 concurrent requests
  });
});
