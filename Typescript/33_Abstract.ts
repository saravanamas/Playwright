abstract class LoginPage {
    private enterUsername() {
        console.log("Username entered")
    }

    private enterPassword() {
        console.log("Password entered")
    }

    private clickLoginButton() {
        console.log("Login Button Clicked")
    }

    abstract verifiedLogin(): void;

    login() {
        this.enterUsername();
        this.enterPassword();
        this.clickLoginButton();
    }
}

class CallingLogin extends LoginPage {
    verifiedLogin() {
        console.log("Login Verified Succesfuly")
    }
}

let cl = new CallingLogin();
cl.login();
cl.verifiedLogin();

