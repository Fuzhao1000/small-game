import { _decorator, Component, Button, director } from 'cc';
import { DataManager } from './DataManager'; // 确保正确引入 DataManager

const { ccclass, property } = _decorator;

@ccclass('SceneSwitcher')
export class SceneSwitcher extends Component {
    @property(Button)
    button: Button = null!;

    start() {
        this.button.node.on('click', this.onButtonClick, this);
    }

    onButtonClick() {

        const dataManager = DataManager.getInstance();
        dataManager.addGold(220);
        dataManager.addExp(50);




        director.loadScene('fight');
    }
}
