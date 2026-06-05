import { _decorator, Component, Button, game } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('QuitGame')
export class QuitGame extends Component {
    @property(Button)
    quitButton: Button | null = null;

    start() {
        if (this.quitButton) {
            this.quitButton.node.on(Button.EventType.CLICK, this.onQuitGame, this);
        }
    }

    onQuitGame() {
        console.log("退出游戏");
        // 退出游戏（仅适用于原生平台）
        game.end();
    }
}
