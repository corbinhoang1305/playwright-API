import { test, expect } from '../fixtures/api.fixtures';
import { testUsers } from '../fixtures/test-data';
import { DataGenerator } from '../../src/utils/data.generator';

test.describe('Regression Tests', () => {
  let authToken: string;

  test.beforeAll(async ({ authService }) => {
    const loginResponse = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    authToken = loginResponse.token;
  });

  test('Complete user workflow @regression', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    // Create user
    const newUser = DataGenerator.generateUser();
    const createdUser = await userService.createUser(newUser);
    expect(createdUser.id).toBeDefined();
    
    // Update user
    const updateData = { name: 'Updated Name' };
    const updatedUser = await userService.updateUser(createdUser.id, updateData);
    expect(updatedUser.name).toBe(updateData.name);
    
    // Search user
    const searchResults = await userService.searchUsers(createdUser.name);
    expect(searchResults.length).toBeGreaterThan(0);
    
    // Delete user
    await userService.deleteUser(createdUser.id);
  });

  test('Complete product workflow @regression', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    // Create product
    const newProduct = DataGenerator.generateProduct();
    const createdProduct = await productService.createProduct(newProduct);
    expect(createdProduct.id).toBeDefined();
    
    // Update product
    const updateData = { name: 'Updated Product' };
    const updatedProduct = await productService.updateProduct(createdProduct.id, updateData);
    expect(updatedProduct.name).toBe(updateData.name);
    
    // Search product
    const searchResults = await productService.searchProducts(createdProduct.name);
    expect(searchResults.length).toBeGreaterThan(0);
    
    // Delete product
    await productService.deleteProduct(createdProduct.id);
  });

  test('Authentication flow @regression', async ({ authService, apiClient }) => {
    // Login
    const loginResponse = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    expect(loginResponse.token).toBeDefined();
    
    // Get current user
    apiClient.setAuthToken(loginResponse.token);
    const currentUser = await authService.getCurrentUser();
    expect(currentUser.email).toBe(testUsers[0].email);
    
    // Logout
    await authService.logout();
  });
});
