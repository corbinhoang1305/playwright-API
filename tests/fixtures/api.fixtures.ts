import { test as base, APIRequestContext } from '@playwright/test';
import { ApiClient } from '../../src/utils/api.client';
import { AuthService } from '../../src/services/auth.service';
import { UserService } from '../../src/services/user.service';
import { ProductService } from '../../src/services/product.service';

interface ApiFixtures {
  apiClient: ApiClient;
  authService: AuthService;
  userService: UserService;
  productService: ProductService;
}

export const test = base.extend<ApiFixtures>({
  apiClient: async ({ request }, use) => {
    const baseUrl = process.env.API_BASE_URL || 'https://api.example.com';
    const apiClient = new ApiClient(request, baseUrl);
    await use(apiClient);
  },

  authService: async ({ apiClient }, use) => {
    const authService = new AuthService(apiClient);
    await use(authService);
  },

  userService: async ({ apiClient }, use) => {
    const userService = new UserService(apiClient);
    await use(userService);
  },

  productService: async ({ apiClient }, use) => {
    const productService = new ProductService(apiClient);
    await use(productService);
  },
});

export { expect } from '@playwright/test';
