import { _decorator, Component, EditBox, Button, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('DeveloperAccess')
export class DeveloperAccess extends Component {
    @property(EditBox)
    passwordInput: EditBox = null!;

    @property(Button)
    confirmButton: Button = null!;

    start() {
        this.confirmButton.node.on('click', this.onConfirmClick, this);
    }

    onConfirmClick() {
        if (this.passwordInput.string === '123456') {
            director.loadScene('scene-2d-007'); // 你的开发者界面场景名
        } else {
            console.warn('密码错误');
        }
    }
}


