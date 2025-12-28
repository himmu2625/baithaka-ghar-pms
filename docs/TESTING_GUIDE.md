# Testing Guide - Baithaka Ghar PMS

## Overview

This guide provides comprehensive information about testing in the Baithaka Ghar PMS application.

---

## Testing Stack

### Core Testing Libraries
- **Jest** - JavaScript testing framework
- **React Testing Library** - Component testing utilities
- **@testing-library/user-event** - User interaction simulation
- **@testing-library/jest-dom** - Custom matchers for DOM

### Configuration Files
- `jest.config.js` - Jest configuration
- `jest.setup.js` - Test environment setup

---

## Running Tests

### Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run tests in CI mode
npm run test:ci
```

---

## Test Structure

### Directory Organization

```
src/
├── components/
│   └── ui/
│       ├── button.tsx
│       └── __tests__/
│           └── button.test.tsx
├── lib/
│   ├── utils.ts
│   └── __tests__/
│       └── utils.test.ts
├── config/
│   ├── constants.ts
│   ├── api.ts
│   └── __tests__/
│       ├── constants.test.ts
│       └── api.test.ts
└── hooks/
    ├── useAuth.ts
    └── __tests__/
        └── useAuth.test.ts
```

---

## Writing Tests

### 1. Utility Function Tests

```typescript
// src/lib/__tests__/utils.test.ts
import { myUtility } from '../utils';

describe('MyUtility', () => {
  it('should do something', () => {
    const result = myUtility('input');
    expect(result).toBe('expected');
  });
});
```

### 2. Component Tests

```typescript
// src/components/__tests__/MyComponent.test.tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MyComponent from '../MyComponent';

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('should handle user interactions', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(<MyComponent onClick={handleClick} />);

    await user.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### 3. Hook Tests

```typescript
// src/hooks/__tests__/useAuth.test.ts
import { renderHook, waitFor } from '@testing-library/react';
import { useAuth } from '../useAuth';

describe('useAuth', () => {
  it('should return user when authenticated', async () => {
    const { result } = renderHook(() => useAuth());

    await waitFor(() => {
      expect(result.current.user).toBeDefined();
    });
  });
});
```

### 4. API Route Tests

```typescript
// src/app/api/__tests__/route.test.ts
import { GET } from '../route';

describe('API Route', () => {
  it('should return 200 status', async () => {
    const request = new Request('http://localhost:3001/api/test');
    const response = await GET(request);

    expect(response.status).toBe(200);
  });
});
```

---

## Testing Best Practices

### 1. Test Naming
- Use descriptive test names
- Follow the pattern: "should [expected behavior] when [condition]"

```typescript
// Good
it('should display error message when login fails', () => {});

// Bad
it('test login', () => {});
```

### 2. AAA Pattern
- **Arrange**: Set up test data
- **Act**: Execute the function/interaction
- **Assert**: Verify the result

```typescript
it('should calculate total price', () => {
  // Arrange
  const items = [{ price: 10 }, { price: 20 }];

  // Act
  const total = calculateTotal(items);

  // Assert
  expect(total).toBe(30);
});
```

### 3. Testing User Behavior
- Test what users see and do, not implementation details
- Use accessible queries (getByRole, getByLabelText)

```typescript
// Good
const button = screen.getByRole('button', { name: /submit/i });

// Bad
const button = container.querySelector('.submit-button');
```

### 4. Async Testing
- Always await async operations
- Use waitFor for async state updates

```typescript
it('should load data', async () => {
  render(<DataComponent />);

  await waitFor(() => {
    expect(screen.getByText('Loaded')).toBeInTheDocument();
  });
});
```

### 5. Mocking
- Mock external dependencies
- Don't mock what you're testing

```typescript
// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ data: 'test' }),
  })
);

// Mock module
jest.mock('../api', () => ({
  fetchData: jest.fn(() => Promise.resolve({})),
}));
```

---

## Coverage Thresholds

Current coverage requirements (configured in jest.config.js):

```javascript
coverageThresholds: {
  global: {
    branches: 70,
    functions: 70,
    lines: 70,
    statements: 70,
  },
}
```

### Viewing Coverage

```bash
npm run test:coverage
```

Coverage report will be generated in `coverage/` directory.

---

## Common Testing Patterns

### 1. Form Testing

```typescript
it('should submit form with valid data', async () => {
  const user = userEvent.setup();
  const handleSubmit = jest.fn();

  render(<Form onSubmit={handleSubmit} />);

  await user.type(screen.getByLabelText('Email'), 'test@example.com');
  await user.type(screen.getByLabelText('Password'), 'password123');
  await user.click(screen.getByRole('button', { name: /submit/i }));

  expect(handleSubmit).toHaveBeenCalledWith({
    email: 'test@example.com',
    password: 'password123',
  });
});
```

### 2. API Call Testing

```typescript
it('should fetch and display data', async () => {
  const mockData = { id: 1, name: 'Test' };

  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockData),
    })
  );

  render(<DataComponent />);

  await waitFor(() => {
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  expect(fetch).toHaveBeenCalledWith('/api/data');
});
```

### 3. Error State Testing

```typescript
it('should display error message on failure', async () => {
  global.fetch = jest.fn(() => Promise.reject('API Error'));

  render(<DataComponent />);

  await waitFor(() => {
    expect(screen.getByText(/error/i)).toBeInTheDocument();
  });
});
```

### 4. Conditional Rendering

```typescript
it('should show loading state initially', () => {
  render(<Component isLoading={true} />);
  expect(screen.getByText('Loading...')).toBeInTheDocument();
});

it('should show content when loaded', () => {
  render(<Component isLoading={false} data={mockData} />);
  expect(screen.getByText('Content')).toBeInTheDocument();
});
```

---

## Mocked Dependencies

### Next.js Router

```typescript
// Automatically mocked in jest.setup.js
import { useRouter } from 'next/navigation';

const router = useRouter();
router.push('/path'); // Already mocked
```

### Next.js Image

```typescript
// Automatically mocked in jest.setup.js
import Image from 'next/image';

<Image src="/test.jpg" alt="Test" /> // Renders as <img>
```

### Environment Variables

```typescript
// Set in jest.setup.js
process.env.MONGODB_URI // 'mongodb://localhost:27017/test'
process.env.JWT_SECRET // 'test-jwt-secret'
```

---

## Debugging Tests

### 1. Debug Output

```typescript
import { render, screen } from '@testing-library/react';

it('should render', () => {
  const { debug } = render(<Component />);

  // Print component HTML
  debug();

  // Print specific element
  debug(screen.getByRole('button'));
});
```

### 2. Screen Queries

```typescript
// See all available queries
screen.logTestingPlaygroundURL();

// See all elements
screen.debug();
```

### 3. Test-Only Output

```typescript
it('should work', () => {
  console.log('Debug info'); // Shows only when test fails
});
```

---

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'

      - run: npm ci
      - run: npm run test:ci

      - name: Upload coverage
        uses: codecov/codecov-action@v2
```

---

## Example Test Files

### 1. Utility Test
See: `src/lib/__tests__/utils.test.ts`

### 2. Configuration Test
See: `src/config/__tests__/constants.test.ts`

### 3. Component Test
See: `src/components/ui/__tests__/button.test.tsx`

---

## Tips & Tricks

1. **Keep tests simple and focused**
   - One test = one concept
   - Don't test multiple things in one test

2. **Use data-testid sparingly**
   - Prefer accessible queries (getByRole, getByLabelText)
   - Use data-testid only when necessary

3. **Clean up after tests**
   - Tests should be independent
   - Use beforeEach/afterEach for setup/teardown

4. **Test edge cases**
   - Empty states
   - Error states
   - Loading states
   - Maximum values
   - Minimum values

5. **Don't test implementation details**
   - Test behavior, not how it's implemented
   - Tests should survive refactoring

---

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Next.js Testing](https://nextjs.org/docs/testing)

---

## Getting Help

- Check existing tests for examples
- Read error messages carefully
- Use `screen.debug()` to see component output
- Check the Testing Library documentation

---

## Next Steps

1. Write tests for all new features
2. Maintain 70%+ code coverage
3. Run tests before committing code
4. Review test coverage reports regularly
