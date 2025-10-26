import { TestUser, TestProduct } from '../../src/types/test.types';

export const testUsers: TestUser[] = [
  {
    email: 'admin@example.com',
    password: 'password',
    name: 'Admin User',
    role: 'admin',
  },
  {
    email: 'john@example.com',
    password: 'password',
    name: 'John User',
    role: 'user',
  },
  {
    email: 'test@example.com',
    password: 'password',
    name: 'Test User',
    role: 'user',
  },
];

export const testProducts: TestProduct[] = [
  {
    name: 'Test Product 1',
    description: 'This is a test product',
    price: 99.99,
    category: 'Electronics',
    inStock: true,
  },
  {
    name: 'Test Product 2',
    description: 'Another test product',
    price: 149.99,
    category: 'Clothing',
    inStock: false,
  },
  {
    name: 'Test Product 3',
    description: 'Third test product',
    price: 29.99,
    category: 'Books',
    inStock: true,
  },
];

export const invalidTestData = {
  invalidEmails: [
    'invalid-email',
    '@example.com',
    'test@',
    'test..test@example.com',
    '',
  ],
  invalidPasswords: [
    '123',
    'abc',
    '',
    'password',
    '12345678',
  ],
  invalidNames: [
    '',
    'a',
    'a'.repeat(256),
  ],
  invalidPrices: [
    -1,
    0,
    'invalid',
    null,
  ],
};
