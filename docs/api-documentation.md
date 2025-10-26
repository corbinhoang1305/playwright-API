# API Documentation

## Overview

This document describes the API endpoints that are being tested in this framework.

## Base URL

- **Development**: `https://dev-api.example.com`
- **Staging**: `https://staging-api.example.com`
- **Production**: `https://api.example.com`

## Authentication

All API endpoints (except login) require authentication via Bearer token.

```http
Authorization: Bearer <your-token>
```

## Endpoints

### Authentication

#### POST /auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "User Name",
    "role": "user"
  },
  "expiresIn": 3600
}
```

#### POST /auth/logout
Logout current user.

#### GET /auth/me
Get current user information.

### Users

#### GET /users
Get all users.

**Query Parameters:**
- `role` (optional): Filter by role (admin, user)
- `search` (optional): Search by name or email

#### GET /users/:id
Get user by ID.

#### POST /users
Create new user.

**Request Body:**
```json
{
  "email": "newuser@example.com",
  "name": "New User",
  "password": "password123",
  "role": "user"
}
```

#### PUT /users/:id
Update user.

#### DELETE /users/:id
Delete user.

### Products

#### GET /products
Get all products.

**Query Parameters:**
- `category` (optional): Filter by category
- `inStock` (optional): Filter by stock status
- `search` (optional): Search by name or description

#### GET /products/:id
Get product by ID.

#### POST /products
Create new product.

**Request Body:**
```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "inStock": true
}
```

#### PUT /products/:id
Update product.

#### DELETE /products/:id
Delete product.

## Error Responses

All error responses follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": {}
  }
}
```

### Common Error Codes

- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

## Rate Limiting

API requests are limited to 1000 requests per hour per IP address.

## Testing

Use the provided test framework to test these endpoints:

```bash
# Run all API tests
npm run test:api

# Run specific test suite
npm run test:api -- --grep "Users"
```
