import { BasePage } from './BasePage.js';

/**
 * LoginPage class - Page Object for authentication
 * This is a template that can be customized based on actual login page structure
 */
export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Define selectors for login page
    this.selectors = {
      emailInput: 'input[type="email"], input[name="email"], #email',
      passwordInput: 'input[type="password"], input[name="password"], #password',
      loginButton: 'button[type="submit"], .login-btn, .btn-login',
      errorMessage: '.error-message, .alert-danger, .error',
      logoutButton: '.logout, .btn-logout, a[href*="logout"]',
      profileIcon: '.profile, .user-icon, .avatar',
    };
  }

  /**
   * Navigate to login page
   */
  async goto() {
    await this.navigate('/login');
    await this.waitForPageLoad();
  }

  /**
   * Perform login
   * @param {string} email - User email
   * @param {string} password - User password
   */
  async login(email, password) {
    await this.fill(this.selectors.emailInput, email);
    await this.fill(this.selectors.passwordInput, password);
    await this.click(this.selectors.loginButton);
  }

  /**
   * Check if user is logged in
   * @returns {Promise<boolean>} True if logged in
   */
  async isLoggedIn() {
    try {
      return await this.isVisible(this.selectors.profileIcon);
    } catch {
      return false;
    }
  }

  /**
   * Perform logout
   */
  async logout() {
    await this.click(this.selectors.logoutButton);
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message
   */
  async getErrorMessage() {
    return await this.getText(this.selectors.errorMessage);
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>} True if error visible
   */
  async hasErrorMessage() {
    return await this.isVisible(this.selectors.errorMessage);
  }
}
