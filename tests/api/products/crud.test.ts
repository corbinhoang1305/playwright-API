import { test, expect } from '../../fixtures/api.fixtures';
import { testUsers } from '../../fixtures/test-data';
import { DataGenerator } from '../../../src/utils/data.generator';

test.describe('Products CRUD Operations', () => {
  let authToken: string;
  let createdProductId: number;

  test.beforeAll(async ({ authService }) => {
    // Login to get auth token
    const loginResponse = await authService.login({
      email: testUsers[0].email,
      password: testUsers[0].password,
    });
    authToken = loginResponse.token;
  });

  test('should create a new product @smoke', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const newProduct = DataGenerator.generateProduct();
    const response = await productService.createProduct(newProduct);

    expect(response).toBeDefined();
    expect(response.name).toBe(newProduct.name);
    expect(response.description).toBe(newProduct.description);
    expect(response.price).toBe(newProduct.price);
    expect(response.category).toBe(newProduct.category);
    expect(response.id).toBeDefined();
    
    createdProductId = response.id;
  });

  test('should get all products', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const products = await productService.getProducts();
    
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBeGreaterThan(0);
  });

  test('should get product by ID', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const product = await productService.getProductById(createdProductId);
    
    expect(product).toBeDefined();
    expect(product.id).toBe(createdProductId);
  });

  test('should update product', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const updateData = {
      name: 'Updated Product Name',
      price: 199.99,
    };
    
    const updatedProduct = await productService.updateProduct(createdProductId, updateData);
    
    expect(updatedProduct.name).toBe(updateData.name);
    expect(updatedProduct.price).toBe(updateData.price);
  });

  test('should search products', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const searchResults = await productService.searchProducts('test');
    
    expect(Array.isArray(searchResults)).toBe(true);
  });

  test('should get products by category', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const electronics = await productService.getProductsByCategory('Electronics');
    
    expect(Array.isArray(electronics)).toBe(true);
    electronics.forEach(product => {
      expect(product.category).toBe('Electronics');
    });
  });

  test('should get in-stock products', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    const inStockProducts = await productService.getInStockProducts();
    
    expect(Array.isArray(inStockProducts)).toBe(true);
    inStockProducts.forEach(product => {
      expect(product.inStock).toBe(true);
    });
  });

  test('should delete product', async ({ productService, apiClient }) => {
    apiClient.setAuthToken(authToken);
    
    await productService.deleteProduct(createdProductId);
    
    // Verify product is deleted by trying to get it
    await expect(async () => {
      await productService.getProductById(createdProductId);
    }).rejects.toThrow();
  });
});
