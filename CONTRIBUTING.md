# Contributing to Playwright Automation Framework

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Install dependencies: `npm install`
4. Install browsers: `npm run install:browsers`
5. Run tests to verify setup: `npm test`

## Development Workflow

1. Create a new branch for your feature/fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes following our coding standards

3. Add/update tests for your changes

4. Run tests to ensure everything passes:
   ```bash
   npm test
   ```

5. Commit your changes with a meaningful commit message:
   ```bash
   git commit -m "feat: add new test for flight booking"
   ```

6. Push to your fork and create a pull request

## Coding Standards

### Page Objects
- Create page objects in `pages/` directory
- Extend `BasePage` for common functionality
- Use descriptive method names
- Keep selectors organized in the constructor

### Tests
- Place E2E tests in `tests/e2e/`
- Place API tests in `tests/api/`
- Place visual tests in `tests/visual/`
- Use descriptive test names
- Follow AAA pattern: Arrange, Act, Assert
- Never catch an error just to log it; a test must fail when something breaks
- For a confirmed site bug, add a test to `knownIssues.spec.js` and call `test.fail()` right before the final assertion

### Naming Conventions
- Page objects: `PascalCase` (e.g., `HomePage.js`)
- Test files: `camelCase.spec.js` (e.g., `flightSearch.spec.js`)
- Methods: `camelCase` (e.g., `searchFlight()`)
- Constants: `UPPER_SNAKE_CASE` (e.g., `MAX_RETRIES`)

### Code Quality
- Write clean, self-documenting code
- Add comments for complex logic
- Keep functions small and focused
- Avoid code duplication (DRY principle)
- Handle errors appropriately

## Testing Guidelines

### Writing Tests
```javascript
test('should perform action successfully', async ({ homePage }) => {
  logStep('Navigate to page');
  await homePage.goto();
  
  logStep('Perform action');
  // Test logic here
  
  logStep('Verify result');
  expect(result).toBe(expected);
});
```

### Test Organization
- Group related tests in `describe` blocks
- Use `beforeEach` for common setup
- Use `afterEach` for cleanup if needed
- Make tests independent and parallelizable

### Assertions
- Use meaningful assertions
- Add custom messages to assertions
- Test both positive and negative cases

## Pull Request Process

1. Update the README.md with details of changes if needed
2. Update documentation for new features
3. Ensure all tests pass
4. Request review from maintainers

### PR Checklist
- [ ] Tests added/updated
- [ ] All tests passing
- [ ] Documentation updated
- [ ] Code follows style guidelines
- [ ] Commit messages are clear
- [ ] No console.log statements (use logStep instead)

## Commit Message Format

Follow conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `test:` - Adding/updating tests
- `refactor:` - Code refactoring
- `chore:` - Maintenance tasks

Example:
```
feat: add login page object and tests
```

## Questions?

If you have questions, please open an issue for discussion.

## Code of Conduct

- Be respectful and inclusive
- Focus on what is best for the community
- Show empathy towards others

Thank you for contributing! 🎭
