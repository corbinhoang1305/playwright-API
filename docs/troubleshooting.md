# Troubleshooting Guide

## Common Issues and Solutions

### 1. Installation Issues

#### Node.js Version Mismatch
**Problem**: Tests fail with Node.js version errors
**Solution**: 
```bash
# Check Node.js version
node --version

# Install correct version (18.x or 20.x)
nvm install 20
nvm use 20
```

#### Playwright Browser Installation
**Problem**: Playwright browsers not installed
**Solution**:
```bash
# Install Playwright browsers
npx playwright install

# Install with system dependencies
npx playwright install --with-deps
```

#### Dependencies Installation
**Problem**: npm install fails
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

### 2. Configuration Issues

#### Environment Variables
**Problem**: Tests fail with missing environment variables
**Solution**:
```bash
# Check if .env file exists
ls -la .env

# Create .env file from template
cp env.example .env

# Verify environment variables
cat .env
```

#### API Base URL
**Problem**: Tests fail to connect to API
**Solution**:
```bash
# Check API base URL in .env
echo $API_BASE_URL

# Test API connectivity
curl -I $API_BASE_URL/health

# Update .env with correct URL
```

#### TypeScript Configuration
**Problem**: TypeScript compilation errors
**Solution**:
```bash
# Check TypeScript configuration
npx tsc --noEmit

# Fix type errors
npm run type-check
```

### 3. Test Execution Issues

#### Test Timeouts
**Problem**: Tests fail with timeout errors
**Solution**:
```typescript
// Increase timeout in test
test.setTimeout(60000); // 60 seconds

// Or in playwright.config.ts
use: {
  timeout: 60000
}
```

#### Authentication Failures
**Problem**: Tests fail with 401 Unauthorized
**Solution**:
```typescript
// Check if token is set correctly
apiClient.setAuthToken('your-token');

// Verify token format
console.log('Token:', token);

// Check token expiration
const tokenData = JSON.parse(atob(token.split('.')[1]));
console.log('Token expires:', new Date(tokenData.exp * 1000));
```

#### Network Connectivity
**Problem**: Tests fail with network errors
**Solution**:
```bash
# Check network connectivity
ping api.example.com

# Check DNS resolution
nslookup api.example.com

# Test with curl
curl -v https://api.example.com/health
```

### 4. Test Data Issues

#### Test Data Not Found
**Problem**: Tests fail because test data doesn't exist
**Solution**:
```typescript
// Check test data in fixtures
import { testUsers } from '../fixtures/test-data';
console.log('Test users:', testUsers);

// Verify data format
expect(testUsers[0]).toHaveProperty('email');
```

#### Data Cleanup Issues
**Problem**: Tests fail due to leftover data
**Solution**:
```typescript
// Clean up after each test
test.afterEach(async ({ userService }) => {
  // Delete test data
  await userService.deleteUser(createdUserId);
});

// Use unique test data
const uniqueEmail = `test-${Date.now()}@example.com`;
```

### 5. Performance Issues

#### Slow Test Execution
**Problem**: Tests take too long to run
**Solution**:
```bash
# Run tests in parallel
npm run test:parallel

# Increase workers
npx playwright test --workers=8

# Run only specific tests
npm run test:smoke
```

#### Memory Issues
**Problem**: Tests fail with out of memory errors
**Solution**:
```bash
# Increase Node.js memory limit
node --max-old-space-size=4096 node_modules/.bin/playwright test

# Run tests with fewer workers
npx playwright test --workers=2
```

### 6. Reporting Issues

#### HTML Report Not Generated
**Problem**: No HTML report after test run
**Solution**:
```bash
# Check if report directory exists
ls -la playwright-report/

# Generate report manually
npm run test:report

# Check test results directory
ls -la test-results/
```

#### Allure Report Issues
**Problem**: Allure report generation fails
**Solution**:
```bash
# Install Allure commandline
npm install -g allure-commandline

# Generate Allure report
allure generate allure-results --clean -o allure-report

# Open Allure report
allure open allure-report
```

### 7. CI/CD Issues

#### GitHub Actions Failures
**Problem**: CI pipeline fails
**Solution**:
```yaml
# Check workflow file syntax
# Verify environment variables
# Check Node.js version in workflow
```

#### Test Artifacts
**Problem**: Test artifacts not uploaded
**Solution**:
```yaml
# Check artifact paths in workflow
# Verify file permissions
# Check artifact size limits
```

### 8. Debugging Tips

#### Enable Debug Mode
```bash
# Run tests in debug mode
npm run test:debug

# Run specific test in debug mode
npx playwright test --debug tests/api/auth/login.test.ts
```

#### Add Console Logs
```typescript
// Add logging to tests
console.log('API Response:', response);
console.log('Test Data:', testData);

// Use Playwright's built-in logging
test.step('Login user', async () => {
  const response = await authService.login(credentials);
  console.log('Login response:', response);
});
```

#### Use Playwright Inspector
```bash
# Open Playwright Inspector
npx playwright test --ui

# Use codegen for new tests
npx playwright codegen
```

### 9. Environment-Specific Issues

#### Development Environment
**Problem**: Tests work locally but fail in CI
**Solution**:
- Check environment variables
- Verify API endpoints
- Check network access

#### Staging Environment
**Problem**: Tests fail in staging
**Solution**:
- Verify staging configuration
- Check test data availability
- Validate API responses

#### Production Environment
**Problem**: Tests fail in production
**Solution**:
- Use read-only operations
- Check rate limits
- Verify authentication

### 10. Getting Help

#### Check Logs
```bash
# Check test execution logs
npm test 2>&1 | tee test.log

# Check Playwright logs
npx playwright test --reporter=line

# Check browser logs
npx playwright test --headed
```

#### Common Commands
```bash
# Run specific test file
npx playwright test tests/api/auth/login.test.ts

# Run tests with specific tag
npx playwright test --grep @smoke

# Run tests in headed mode
npx playwright test --headed

# Generate test report
npm run test:report
```

#### Resources
- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [GitHub Issues](https://github.com/your-repo/issues)

## Contact Support

If you're still experiencing issues:

1. Check this troubleshooting guide
2. Search existing GitHub issues
3. Create a new issue with:
   - Error message
   - Steps to reproduce
   - Environment details
   - Test logs
