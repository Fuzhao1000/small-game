import { _decorator, Component, Label, EditBox, Button, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('RegisterHandler')  
export class RegisterHandler extends Component {  
    @property(EditBox)
    usernameInput: EditBox | null = null;

    @property(EditBox)
    passwordInput: EditBox | null = null;

    @property(Label)
    feedbackLabel: Label | null = null;

    @property(Button)
    registerButton: Button = null!;

    @property(Button)
    loginButton: Button = null!;

    start() {
        
        this.registerButton.node.on('click', this.onRegisterClick, this);
        
        this.loginButton.node.on('click', this.onLoginClick, this);
    }

 
    onRegisterClick() {
        const username = this.usernameInput ? this.usernameInput.string.trim() : '';
        const password = this.passwordInput ? this.passwordInput.string.trim() : '';

        if (!username || !password) {
            this.showFeedback("请输入账号或密码", 3);
            return;
        }

       
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);

        console.log(`Registered successfully: username = ${username}, password = ${password}`);

        this.showFeedback("注册成功", 3);
    }

 
    onLoginClick() {
        const username = this.usernameInput ? this.usernameInput.string.trim() : '';
        const password = this.passwordInput ? this.passwordInput.string.trim() : '';

        if (!username || !password) {
            this.showFeedback("请输入账号或密码", 3);
            return;
        }

        
        let storedUsername = localStorage.getItem("username");
        let storedPassword = localStorage.getItem("password");

       
        if (username === storedUsername && password === storedPassword) {
            console.log("Login successful");
            this.showFeedback("登录成功", 3);
            this.scheduleOnce(() => {
                director.loadScene("main"); 
            }, 3);
        } else if (!storedUsername) {
            this.showFeedback("找不到用户，请注册", 3);
        } else {
            this.showFeedback("不正确的账号或密码", 3);
        }
    }

  
    private showFeedback(message: string, displayTime: number = 3) {
        if (this.feedbackLabel) {
            this.feedbackLabel.string = message;
            this.feedbackLabel.node.active = true;

           
            this.scheduleOnce(() => {
                this.feedbackLabel.node.active = false;
            }, displayTime);
        }
    }
}
