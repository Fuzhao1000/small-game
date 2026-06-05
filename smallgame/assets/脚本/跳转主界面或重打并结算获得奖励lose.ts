import { _decorator, Component, Button, director } from 'cc';
import { DataManager } from './DataManager'; // 确保正确引入 DataManager

const { ccclass, property } = _decorator;

@ccclass('SceneSwitcher')
export class SceneSwitcher extends Component {
    @property(Button)
    mainButton: Button = null!; // 跳转到 main 场景的按钮

    @property(Button)
    fightButton: Button = null!; // 跳转到 fight 场景的按钮

    start() {
        // 绑定按钮事件
        this.mainButton.node.on('click', this.onMainButtonClick, this);
        this.fightButton.node.on('click', this.onFightButtonClick, this);
    }

    // 切换到 Main 场景
    onMainButtonClick() {
        const dataManager = DataManager.getInstance();
        dataManager.addGold(2);
        dataManager.addExp(5);

        director.loadScene('main');
    }

    // 切换到 Fight 场景
    onFightButtonClick() {
        const dataManager = DataManager.getInstance();
        dataManager.addGold(22);
        dataManager.addExp(5);

        director.loadScene('firstbattle');
    }
}
