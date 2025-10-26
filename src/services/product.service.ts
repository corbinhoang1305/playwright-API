import { ApiClient } from '../utils/api.client';
import { Product, CreateProductRequest } from '../types/api.types';

export class ProductService {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async getProducts(): Promise<Product[]> {
    const response = await this.apiClient.get<Product[]>('/products');
    return response.data;
  }

  async getProductById(id: number): Promise<Product> {
    const response = await this.apiClient.get<Product>(`/products/${id}`);
    return response.data;
  }

  async createProduct(productData: CreateProductRequest): Promise<Product> {
    const response = await this.apiClient.post<Product>('/products', productData);
    return response.data;
  }

  async updateProduct(id: number, productData: Partial<CreateProductRequest>): Promise<Product> {
    const response = await this.apiClient.put<Product>(`/products/${id}`, productData);
    return response.data;
  }

  async deleteProduct(id: number): Promise<void> {
    await this.apiClient.delete(`/products/${id}`);
  }

  async searchProducts(query: string): Promise<Product[]> {
    const response = await this.apiClient.get<Product[]>(`/products/search?q=${query}`);
    return response.data;
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    const response = await this.apiClient.get<Product[]>(`/products?category=${category}`);
    return response.data;
  }

  async getInStockProducts(): Promise<Product[]> {
    const response = await this.apiClient.get<Product[]>('/products?inStock=true');
    return response.data;
  }
}
