import { _decorator, Component, Label } from 'cc';
import { DataManager } from './DataManager';

const { ccclass, property } = _decorator;

@ccclass('GoldDisplay')
export class GoldDisplay extends Component {
    @property(Label)
    goldLabel: Label = null!;

    onLoad() {
        this.updateGold();
    }

    updateGold() {
        this.goldLabel.string = `金币: ${DataManager.getInstance().getGold()}`;
    
    }
}
