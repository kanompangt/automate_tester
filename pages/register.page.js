// tests/pages/register.page.js

export class RegisterPage {
  constructor(page) {
    this.page = page;


    this.phoneInput = page.locator('#phone');

    
    this.otpInput = page.locator('#otp');
    this.promoInput = page.locator('#promo');

    this.submitBtn = page.locator('button[type="submit"]');
  }

  async goto() {
    await this.page.goto('https://portal.uat.gofive.co.th/Register/empeo');
    await this.page.waitForLoadState('networkidle');
  }

  async fillPhone(phone) {
    await this.phoneInput.waitFor({ state: 'visible' });
    await this.phoneInput.fill(phone);
  }

  async fillOTP(otp) {
    await this.otpInput.fill(otp);
  }

  async fillPromo(code) {
    await this.promoInput.fill(code);
  }

  async submit() {
    await this.submitBtn.click();
  }
}
