# API Testing Framework với Playwright & TypeScript

Dự án API Testing chuyên nghiệp sử dụng Playwright và TypeScript để test các API endpoints một cách hiệu quả và có tổ chức.

## 📁 Cấu trúc dự án

```
api-testing-playwright/
├── src/                          # Source code chính
│   ├── types/                    # TypeScript type definitions
│   │   ├── api.types.ts         # API response/request types
│   │   └── test.types.ts        # Test configuration types
│   ├── utils/                    # Utility functions
│   │   ├── api.client.ts        # API client wrapper
│   │   ├── test.helpers.ts      # Test helper functions
│   │   └── data.generator.ts    # Test data generation
│   └── services/                 # API service classes
│       ├── auth.service.ts       # Authentication service
│       ├── user.service.ts       # User management service
│       └── product.service.ts    # Product management service
├── tests/                        # Test files
│   ├── api/                      # API test cases
│   │   ├── auth/                 # Authentication tests
│   │   │   └── login.test.ts     # Login functionality tests
│   │   ├── users/                # User management tests
│   │   │   └── crud.test.ts      # User CRUD operations
│   │   └── products/             # Product management tests
│   │       └── crud.test.ts      # Product CRUD operations
│   ├── smoke/                    # Smoke tests
│   │   └── smoke.test.ts         # Critical functionality tests
│   ├── regression/               # Regression tests
│   │   └── regression.test.ts    # Full workflow tests
│   ├── performance/              # Performance tests
│   │   └── performance.test.ts   # API performance tests
│   ├── fixtures/                 # Test fixtures và data
│   │   ├── test-data.ts          # Test data definitions
│   │   └── api.fixtures.ts       # Playwright fixtures
│   └── setup/                    # Test setup files
│       ├── global.setup.ts       # Global test setup
│       └── global.teardown.ts    # Global test teardown
├── config/                       # Configuration files
│   ├── environments/             # Environment-specific configs
│   │   ├── dev.json              # Development environment
│   │   ├── staging.json          # Staging environment
│   │   └── prod.json             # Production environment
│   └── test-data/                # Test data files
│       ├── users.json            # User test data
│       └── products.json         # Product test data
├── reports/                      # Test reports
│   ├── html/                     # HTML reports
│   ├── json/                     # JSON reports
│   └── allure/                   # Allure reports
├── docs/                         # Documentation
│   ├── api-documentation.md      # API documentation
│   ├── test-strategy.md          # Testing strategy
│   └── troubleshooting.md       # Troubleshooting guide
├── scripts/                      # Utility scripts
│   ├── setup.sh                  # Project setup script
│   ├── run-tests.sh              # Test execution script
│   └── generate-report.sh        # Report generation script
├── .github/                      # GitHub workflows
│   └── workflows/
│       ├── ci.yml                # Continuous Integration
│       └── cd.yml                # Continuous Deployment
├── package.json                  # Node.js dependencies
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── .eslintrc.js                  # ESLint configuration
├── .gitignore                    # Git ignore rules
├── env.example                   # Environment variables template
└── README.md                     # Project documentation
```

## 🚀 Cài đặt và thiết lập

### 1. Cài đặt dependencies

```bash
# Cài đặt Node.js dependencies
npm install

# Cài đặt Playwright browsers
npm run install:browsers
```

### 2. Cấu hình environment

```bash
# Copy file environment template
cp env.example .env

# Chỉnh sửa file .env với thông tin API của bạn
```

### 3. Cấu hình API endpoints

Chỉnh sửa file `env.example` với thông tin API của bạn:

```env
API_BASE_URL=https://your-api.com
API_VERSION=v1
API_KEY=your_api_key_here
```

## 🧪 Chạy tests

### Chạy tất cả tests

```bash
# Chạy tất cả tests
npm test

# Chạy tests với UI mode
npm run test:ui

# Chạy tests với debug mode
npm run test:debug
```

### Chạy tests theo loại

```bash
# Smoke tests (tests quan trọng nhất)
npm run test:smoke

# API tests
npm run test:api

# Regression tests
npm run test:regression

# Performance tests
npm run test:performance
```

### Chạy tests song song

```bash
# Chạy tests với 4 workers song song
npm run test:parallel
```

## 📊 Báo cáo và kết quả

### Xem báo cáo HTML

```bash
# Tạo và mở báo cáo HTML
npm run test:report
```

### Xem báo cáo Allure

```bash
# Tạo báo cáo Allure
npm run report

# Mở báo cáo Allure
npm run report:open
```

## 🔧 Cấu hình

### Playwright Configuration

File `playwright.config.ts` chứa cấu hình chính:

- **Test Directory**: `./tests`
- **Parallel Execution**: Bật
- **Retries**: 2 lần trên CI, 0 lần local
- **Reporters**: HTML, JSON, JUnit, Allure
- **Base URL**: Từ environment variable

### TypeScript Configuration

File `tsconfig.json` cấu hình:

- **Target**: ES2020
- **Module**: CommonJS
- **Strict Mode**: Bật
- **Path Mapping**: Hỗ trợ alias imports

## 📝 Viết tests

### 1. Tạo test mới

```typescript
import { test, expect } from '../fixtures/api.fixtures';

test.describe('Your Test Suite', () => {
  test('should do something @smoke', async ({ apiClient }) => {
    const response = await apiClient.get('/endpoint');
    expect(response.success).toBe(true);
  });
});
```

### 2. Sử dụng services

```typescript
test('should create user', async ({ userService, apiClient }) => {
  apiClient.setAuthToken('your-token');
  
  const newUser = {
    email: 'test@example.com',
    name: 'Test User',
    password: 'password123'
  };
  
  const response = await userService.createUser(newUser);
  expect(response.id).toBeDefined();
});
```

### 3. Sử dụng test data

```typescript
import { testUsers } from '../fixtures/test-data';

test('should login with test user', async ({ authService }) => {
  const response = await authService.login(testUsers[0]);
  expect(response.token).toBeDefined();
});
```

## 🏷️ Test Tags

Sử dụng tags để phân loại tests:

- `@smoke`: Tests quan trọng nhất
- `@api`: API tests
- `@regression`: Regression tests
- `@performance`: Performance tests

## 📈 Best Practices

### 1. Test Organization

- Nhóm tests theo chức năng
- Sử dụng describe blocks có ý nghĩa
- Tách biệt test data và test logic

### 2. Test Data Management

- Sử dụng DataGenerator cho dynamic data
- Sử dụng fixtures cho static data
- Clean up data sau mỗi test

### 3. Error Handling

- Test cả positive và negative cases
- Sử dụng proper assertions
- Handle async operations correctly

### 4. Performance

- Set appropriate timeouts
- Sử dụng parallel execution
- Monitor response times

## 🔍 Debugging

### 1. Debug mode

```bash
# Chạy test với debug mode
npm run test:debug
```

### 2. Logs

- Console logs trong tests
- Playwright trace files
- Screenshots on failure

### 3. Common Issues

- Check environment variables
- Verify API endpoints
- Check network connectivity
- Review test data

## 🚀 CI/CD Integration

### GitHub Actions

File `.github/workflows/ci.yml`:

```yaml
name: API Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm test
```

## 📚 Tài liệu tham khảo

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Allure Reporting](https://docs.qameta.io/allure/)

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📄 License

MIT License - xem file LICENSE để biết thêm chi tiết.

## 👥 Team

- **Lead Developer**: Your Name
- **QA Engineer**: Your Name
- **DevOps Engineer**: Your Name

---

**Lưu ý**: Đây là template dự án API Testing chuyên nghiệp. Hãy tùy chỉnh theo nhu cầu cụ thể của dự án bạn.
