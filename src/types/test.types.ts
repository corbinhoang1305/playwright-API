// Test Configuration Types
export interface TestConfig {
  baseUrl: string;
  timeout: number;
  retries: number;
  parallel: boolean;
  workers: number;
}

// Test Data Types
export interface TestUser {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'user';
}

export interface TestProduct {
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
}

// Test Result Types
export interface TestResult {
  testName: string;
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  error?: string;
  steps: TestStep[];
}

export interface TestStep {
  name: string;
  status: 'passed' | 'failed' | 'skipped';
  duration: number;
  error?: string;
}

// Environment Types
export interface Environment {
  name: string;
  baseUrl: string;
  apiKey: string;
  testData: TestData;
}

export interface TestData {
  users: TestUser[];
  products: TestProduct[];
  validTokens: string[];
}
