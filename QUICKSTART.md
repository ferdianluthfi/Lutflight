# Quick Start Guide

Get up and running with Playwright automation in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- npm or yarn

## Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npm run install:browsers
```

## Run Your First Test

```bash
# Run all tests (headless)
npm test

# Run tests with browser UI visible
npm run test:headed

# Run tests in interactive UI mode (recommended for learning)
npm run test:ui
```

## Project Tour

### 📁 Key Directories

- **`tests/`** - Your test files
  - `e2e/` - End-to-end UI tests
  - `api/` - API tests
  - `visual/` - Visual regression tests
  
- **`pages/`** - Page Object Models
  - `BasePage.js` - Base class with common methods
  - `HomePage.js` - Home page object
  
- **`fixtures/`** - Test fixtures and setup
- **`utils/`** - Helper functions and test data

### 🎯 Quick Commands

```bash
# Run specific test type
npm run test:e2e      # Only E2E tests
npm run test:api      # Only API tests
npm run test:visual   # Only visual tests

# Run on specific browser
npm run test:chrome   # Chrome/Chromium
npm run test:firefox  # Firefox
npm run test:webkit   # Safari/WebKit
npm run test:mobile   # Mobile browsers

# View test report
npm run report

# Generate tests by recording actions
npm run codegen
```

## Writing Your First Test

1. Create a new test file in `tests/e2e/`:

```javascript
import { test, expect } from '../../fixtures/pageFixtures.js';
import { logStep } from '../../utils/helpers.js';

test.describe('My Feature Tests', () => {
  test('should do something', async ({ homePage }) => {
    logStep('Navigate to home page');
    await homePage.goto();
    
    logStep('Verify page loads');
    const title = await homePage.getTitle();
    expect(title).toBeTruthy();
  });
});
```

2. Run your test:

```bash
npm run test:e2e
```

## Creating a Page Object

1. Create a new file in `pages/`:

```javascript
import { BasePage } from './BasePage.js';

export class MyPage extends BasePage {
  constructor(page) {
    super(page);
    
    this.selectors = {
      button: '.my-button',
      input: '#my-input',
    };
  }

  async clickButton() {
    await this.click(this.selectors.button);
  }
}
```

2. Add it to fixtures in `fixtures/pageFixtures.js`:

```javascript
import { MyPage } from '../pages/MyPage.js';

export const test = base.extend({
  myPage: async ({ page }, use) => {
    const myPage = new MyPage(page);
    await use(myPage);
  },
});
```

3. Use it in your test:

```javascript
test('should use my page', async ({ myPage }) => {
  await myPage.goto();
  await myPage.clickButton();
});
```

## Debugging Tests

### Method 1: UI Mode (Best for beginners)
```bash
npm run test:ui
```
- Interactive interface
- Time travel debugging
- Watch mode

### Method 2: Debug Mode
```bash
npm run test:debug
```
- Playwright Inspector
- Step through tests
- View console logs

### Method 3: Headed Mode
```bash
npm run test:headed
```
- Watch tests run in browser
- See what's happening

## Test Results

After running tests:

```bash
# View HTML report
npm run report
```

Reports include:
- ✅ Test results
- 📸 Screenshots on failure
- 🎥 Videos on failure
- 📊 Test traces

## Common Issues

### Tests fail because site is not accessible?
The site `luthflight.luthfiferdian.com` needs to be accessible. Tests are configured to handle errors gracefully.

### Browsers not installed?
```bash
npm run install:browsers
```

### Need to update selectors?
Edit the `selectors` object in the relevant page object file in `pages/`.

## Next Steps

1. ✅ Run existing tests
2. 📝 Read the full [README.md](README.md)
3. 🎓 Check out [CONTRIBUTING.md](CONTRIBUTING.md)
4. 🔨 Create your own tests
5. 📚 Visit [Playwright Docs](https://playwright.dev)

## Getting Help

- Check test output for error messages
- Use `npm run test:debug` to step through tests
- Read error traces in test results
- View screenshots in `test-results/`

Happy Testing! 🎭
