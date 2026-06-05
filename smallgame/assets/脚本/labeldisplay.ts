import { _decorator, Component, Label } from 'cc';
import { DataManager } from './DataManager'; // 假设你已经有这个管理玩家数据的单例
const { ccclass, property } = _decorator;

@ccclass('LevelDisplay')
export class LevelDisplay extends Component {
    @property(Label)
    levelLabel: Label = null!;

    onLoad() {
        this.updateLevel();
    }

    updateLevel() {
        const level = DataManager.getInstance().getLevel(); // 假设你有这个方法
        this.levelLabel.string = `当前等级：${level}`;
    }
}

