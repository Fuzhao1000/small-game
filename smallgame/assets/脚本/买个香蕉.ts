import { _decorator, Component, Button, Label } from 'cc';
import { DataManager } from './DataManager';
const { ccclass, property } = _decorator;

@ccclass('PurchaseBananaButton')
export class PurchaseBananaButton extends Component {
    @property(Button)
    buyButton: Button = null!;

    @property(Label)
    goldLabel: Label = null!;

   

    readonly bananaPrice: number = 100;

    onLoad() {
        this.buyButton.node.on(Button.EventType.CLICK, this.buyBanana, this);
        this.updateUI();
    }

    buyBanana() {
        const success = DataManager.getInstance().deGold(this.bananaPrice);
        if (success) {
            DataManager.getInstance().addItem('香蕉', 1);
            console.log('购买成功！获得一个香蕉');
        } else {
            console.log('金币不足，购买失败');
        }
        this.updateUI();
    }

    updateUI() {
        const dm = DataManager.getInstance();
        this.goldLabel.string = `金币：${dm.getGold()}`;
       
    }
}
