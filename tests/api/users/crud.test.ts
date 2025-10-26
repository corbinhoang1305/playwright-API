import { test, expect } from '../../fixtures/api.fixtures';
import { testUsers } from '../../fixtures/test-data';
import { DataGenerator } from '../../../src/utils/data.generator';

test.describe('Users CRUD Operations', () => {
  let authToken: string;
  let createdUserId: number;

  test.beforeAll(async ({ authService }) => {
    // Login to get auth token
    const loginResponse = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    authToken = loginResponse.token;
  });

  test('should create a new user @smoke', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const newUser = DataGenerator.generateUser();
    const response = await userService.createUser(newUser);

    expect(response).toBeDefined();
    expect(response.email).toBe(newUser.email);
    expect(response.name).toBe(newUser.name);
    expect(response.role).toBe(newUser.role);
    expect(response.id).toBeDefined();
    
    createdUserId = response.id;
  });

  test('should get all users', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const users = await userService.getUsers();
    
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
  });

  test('should get user by ID', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const user = await userService.getUserById(createdUserId);
    
    expect(user).toBeDefined();
    expect(user.id).toBe(createdUserId);
  });

  test('should update user', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const updateData = {
      name: 'Updated Name',
      role: 'admin' as const,
    };
    
    const updatedUser = await userService.updateUser(createdUserId, updateData);
    
    expect(updatedUser.name).toBe(updateData.name);
    expect(updatedUser.role).toBe(updateData.role);
  });

  test('should search users', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const searchResults = await userService.searchUsers('test');
    
    expect(Array.isArray(searchResults)).toBe(true);
  });

  test('should get users by role', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const adminUsers = await userService.getUsersByRole('admin');
    
    expect(Array.isArray(adminUsers)).toBe(true);
    adminUsers.forEach(user => {
      expect(user.role).toBe('admin');
    });
  });

  test('should delete user', async ({ userService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    await userService.deleteUser(createdUserId);
    
    // Verify user is deleted by trying to get it
    await expect(async () => {
      await userService.getUserById(createdUserId);
    }).rejects.toThrow();
  });
});
