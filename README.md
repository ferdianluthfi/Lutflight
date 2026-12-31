# Playwright Automation Framework

Professional Playwright test automation framework for **flight.luthfiferdian.com**

## 🚀 Features

- **Page Object Model (POM)** architecture for maintainable tests
- **Multiple test types**: E2E, API, and Visual regression testing
- **Cross-browser testing**: Chromium, Firefox, WebKit
- **Mobile testing**: iOS Safari and Android Chrome viewports
- **Parallel execution** for faster test runs
- **Screenshots and videos** on test failures
- **HTML reports** with detailed test results
- **Reusable fixtures and utilities**
- **TypeScript-ready** configuration

## 📁 Project Structure

```
Playwright/
├── pages/                  # Page Object Models
│   ├── BasePage.js        # Base page with common methods
│   ├── HomePage.js        # Home page and search form
│   ├── SearchResultsPage.js
│   ├── BookingPage.js
│   └── TripsPage.js       # Active bookings and history
├── tests/                 # Test files
│   ├── e2e/              # End-to-end tests
│   │   ├── home.spec.js
│   │   ├── flightSearch.spec.js
│   │   ├── booking.spec.js
│   │   └── knownIssues.spec.js  # Site bugs, marked with test.fail()
│   ├── api/              # API tests
│   │   └── api.spec.js
│   └── visual/           # Visual regression tests
│       └── visual.spec.js
├── fixtures/             # Custom test fixtures
│   └── pageFixtures.js
├── utils/                # Helper utilities
│   ├── testData.js       # Test data generators
│   └── helpers.js        # Common helpers
├── playwright.config.js  # Playwright configuration
├── package.json         # Project dependencies
└── README.md           # This file
```

## 🛠️ Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Playwright
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npm run install:browsers
   ```

## 🧪 Running Tests

### All Tests
```bash
npm test
```

### Specific Test Types
```bash
# E2E tests only
npm run test:e2e

# API tests only
npm run test:api

# Visual regression tests
npm run test:visual
```

### Specific Browsers
```bash
# Chrome/Chromium
npm run test:chrome

# Firefox
npm run test:firefox

# Safari/WebKit
npm run test:webkit

# Mobile browsers
npm run test:mobile
```

### Interactive Modes
```bash
# Headed mode (see browser)
npm run test:headed

# UI mode (interactive)
npm run test:ui

# Debug mode
npm run test:debug
```

### View Test Reports
```bash
npm run report
```

## 📝 Test Configuration

Configuration is managed in `playwright.config.js`:

- **Base URL**: https://flight.luthfiferdian.com
- **Timeout**: 30s navigation, 15s actions
- **Retries**: 2 on CI, 0 locally
- **Reporters**: HTML, List, JSON
- **Screenshots**: On failure
- **Videos**: Retained on failure
- **Trace**: On first retry

## 🎯 Page Object Model

### BasePage
Common methods available in all page objects:
- `navigate(url)` - Navigate to URL
- `click(selector)` - Click element
- `fill(selector, text)` - Fill input
- `getText(selector)` - Get text content
- `isVisible(selector)` - Check visibility
- `waitForElement(selector)` - Wait for element
- `takeScreenshot(name)` - Capture screenshot

### HomePage
The home page and its search form:
- `goto()` - Navigate to home page
- `searchFlight({ from, to, day })` - Search by airport code and day of next month
- `selectCity(input, code)` - Pick a city suggestion

### SearchResultsPage
- `openFilters()`, `getPrices()`, `bookFlight(index)`

### BookingPage and TripsPage
- `confirmBooking({ name, email })` - Fill in passenger details and confirm
- `completeButton`, `cancelButton`, `undoButton`, `historyLink` - Manage saved bookings

## 🔧 Utilities

### Test Data Helpers (`utils/testData.js`)
- `generateRandomString()` - Random string generation
- `generateRandomEmail()` - Random email generation
- `getFutureDate(days)` - Get future date
- `formatDate(date)` - Format date
- `sampleFlightData` - Sample test data

### Test Helpers (`utils/helpers.js`)
- `wait(ms)` - Wait for duration
- `retryUntilSuccess()` - Retry function
- `getScreenshotName()` - Generate screenshot filename
- `logStep(step)` - Log test steps

## 📊 CI/CD Integration

The framework is CI-ready with:
- Automatic retries on CI environments
- Single worker on CI for stability
- `forbidOnly` to prevent accidental test.only
- JSON reporter for integration
- Environment-based configuration

### Example GitHub Actions workflow:
```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## 🎨 Code Generation

Generate tests by interacting with the site:
```bash
npm run codegen
```

This opens the browser and records your actions as test code.

## 📸 Screenshots and Videos

- Screenshots saved to `test-results/` on failure
- Videos retained on failure in `test-results/`
- Full page screenshots available via `takeScreenshot()` method

## 🐛 Debugging

### Debug Mode
```bash
npm run test:debug
```

### Headed Mode
```bash
npm run test:headed
```

### UI Mode (Recommended)
```bash
npm run test:ui
```

### VS Code Debugging
Install the Playwright extension for VS Code for integrated debugging.

## 📈 Best Practices

1. **Use Page Objects** - Keep selectors in page objects, not tests
2. **Use Fixtures** - Leverage custom fixtures for setup/teardown
3. **Descriptive Names** - Use clear test and step descriptions
4. **Wait Properly** - Use built-in waits, avoid hard waits
5. **Parallel Safe** - Tests should be independent and parallel-safe
6. **Clean Data** - Use unique test data to avoid conflicts
7. **Error Handling** - Let errors fail the test; never swallow them in a try-catch
8. **Screenshots** - Take screenshots for debugging
9. **Assertions** - Use meaningful assertions with messages

## 🔍 Advanced Features

### Custom Fixtures
Create reusable test contexts in `fixtures/pageFixtures.js`

### Visual Testing
Compare screenshots across test runs to catch visual regressions. The committed baselines come from the CI runner (Ubuntu 24.04). To compare on another system, first create local ones with `npm run test:visual -- --update-snapshots` and don't commit them.

### API Testing
Test backend APIs directly with Playwright's request context

### Mobile Testing
Test responsive design on various mobile viewports

## 📚 Documentation

- [Playwright Documentation](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [API Reference](https://playwright.dev/docs/api/class-playwright)

## 🤝 Contributing

1. Create a feature branch
2. Add tests for new features
3. Ensure all tests pass
4. Submit a pull request

## 📄 License

ISC

## 👤 Author

Luthfi Ferdian

---

**Happy Testing! 🎭**

