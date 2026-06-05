import { _decorator, Component, Button, director } from 'cc';
import { DataManager } from './DataManager'; // 确保正确引入 DataManager

const { ccclass, property } = _decorator;

@ccclass('SceneSwitcher')
export class SceneSwitcher extends Component {
    @property(Button)
    button: Button = null!;
    @property(Button)
    button2: Button = null!;
    start() {
        this.button.node.on('click', this.onButtonClick, this);
        this.button2.node.on('click', this.onButtonClick2, this);
    }

    onButtonClick() {
        const dataManager = DataManager.getInstance();

        // 添加奖励
        dataManager.addGold(220);
        dataManager.addExp(50);

        // ✅ 标记已完成的关卡
        dataManager.addClearedStage?.('stage1-1');

        // 切换回主场景
        director.loadScene('main');
    }
    onButtonClick2() {
        const dataManager = DataManager.getInstance();

        // 添加奖励
        dataManager.addGold(220);
        dataManager.addExp(50);

        // ✅ 标记已完成的关卡
        dataManager.addClearedStage?.('stage1-1');

        // 切换回主场景
        director.loadScene('fight');
    }
}
