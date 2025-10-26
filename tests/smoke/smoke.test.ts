import { test, expect } from '../fixtures/api.fixtures';
import { testUsers } from '../fixtures/test-data';

test.describe('Smoke Tests', () => {
  test('API should be accessible @smoke', async ({ apiClient }) => {
    const response = await apiClient.get('/health');
    expect(response.success).toBe(true);
    expect(response.status).toBe(200);
  });

  test('Authentication endpoint should work @smoke', async ({ authService }) => {
    const loginResponse = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    
    expect(loginResponse.token).toBeDefined();
    expect(loginResponse.user).toBeDefined();
  });

  test('Users endpoint should be accessible @smoke', async ({ userService, authService, apiClient }) => {
    const loginResponse = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    
    apiClient.setAuthToken(loginResponse.token);
    const users = await userService.getUsers();
    
    expect(Array.isArray(users)).toBe(true);
  });

  test('Products endpoint should be accessible @smoke', async ({ productService, authService, apiClient }) => {
    const loginResponse = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    
    apiClient.setAuthToken(loginResponse.token);
    const products = await productService.getProducts();
    
    expect(Array.isArray(products)).toBe(true);
  });
});
