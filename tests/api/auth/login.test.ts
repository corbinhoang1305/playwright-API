import { test, expect } from '../../fixtures/api.fixtures';
import { testUsers, invalidTestData } from '../../fixtures/test-data';
import { TestHelpers } from '../../../src/utils/test.helpers';

test.describe('Authentication - Login', () => {
  test('should login successfully with valid credentials @smoke', async ({ authService }) => {
    const validUser = testUsers[0];
    
    const response = await authService.login({
      email: validUser.email,
      password: validUser.password,
    });

    expect(response.token).toBeDefined();
    expect(response.user).toBeDefined();
    expect(response.user.email).toBe(validUser.email);
    expect(response.expires_in).toBeGreaterThan(0);
  });

  test('should fail login with invalid email', async ({ authService }) => {
    const invalidEmail = invalidTestData.invalidEmails[0];
    
    await expect(async () => {
      await authService.login({
        email: invalidEmail,
        password: testUsers[0].password,
      });
    }).rejects.toThrow();
  });

  test('should fail login with invalid password', async ({ authService }) => {
    const invalidPassword = invalidTestData.invalidPasswords[0];
    
    await expect(async () => {
      await authService.login({
        email: testUsers[0].email,
        password: invalidPassword,
      });
    }).rejects.toThrow();
  });

  test('should fail login with empty credentials', async ({ authService }) => {
    await expect(async () => {
      await authService.login({
        email: '',
        password: '',
      });
    }).rejects.toThrow();
  });

  test('should fail login with non-existent user', async ({ authService }) => {
    await expect(async () => {
      await authService.login({
        email: 'nonexistent@example.com',
        password: 'password123',
      });
    }).rejects.toThrow();
  });
});
