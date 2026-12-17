class LoginPage {
    private enterUsername() {
        console.log("Username entered")
    }

    private enterPassword() {
        console.log("Password entered")
    }

    private clickLoginButton() {
        console.log("Login Button Clicked")
    }

    login() {
        this.enterUsername();
        this.enterPassword();
        this.clickLoginButton();
    }
}

let loginPage = new LoginPage();
loginPage.login();

