import { _decorator, Component, Label, Button } from 'cc';
const { ccclass, property } = _decorator;

const THRESHOLDS = [10, 25, 100, 200, 300, 500];
const REWARDS = [188, 388, 1288, 3688, 4888, 6888];

import { DataManager } from './DataManager';

@ccclass('DiamondRebate')
export class DiamondRebate extends Component {
    @property(Label)
    rebateLabel: Label = null!;

    @property(Label)
    goldLabel: Label = null!;

    @property([Button])
    rewardButtons: Button[] = [];

    @property(Button)
    resetButton: Button = null!;


    private claimed: boolean[] = [false, false, false, false, false, false];

    onLoad() {

        this.rewardButtons.forEach((btn, index) => {
            btn.node.on(Button.EventType.CLICK, () => {
                this.onClaimReward(index);
            }, this);
        });
        this.resetButton.node.on(Button.EventType.CLICK, this.resetAllClaims, this);

        this.loadClaimStatus();
        this.updateUI();
        this.refreshRebateDisplay();
    }

    updateUI() {
        const consumed = DataManager.getInstance().getljxh();
        for (let i = 0; i < this.rewardButtons.length; i++) {
            const btn = this.rewardButtons[i];
            const isAvailable = consumed >= THRESHOLDS[i];
            btn.interactable = isAvailable && !this.claimed[i];

            // 可选：显示“已领取”状态
            const label = btn.node.getComponentInChildren(Label);
            if (label) {
                label.string = this.claimed[i] ? '已领取' : `领取`;
            }
        }
    }

    refreshRebateDisplay() {
        const consumed = DataManager.getInstance().getljxh();
        this.rebateLabel.string = `累计消耗钻石：${consumed}`;
    }

    resetAllClaims() {
        this.claimed = [false, false, false, false, false, false];
        this.saveClaimStatus();
        this.updateUI();
        console.log("重置所有领取状态成功");
    }

    onClaimReward(index: number) {
        if (this.claimed[index]) return;

        const consumed = DataManager.getInstance().getljxh();
        if (consumed >= THRESHOLDS[index]) {
            const goldAmount = REWARDS[index];
            DataManager.getInstance().addGold(goldAmount);
            this.goldLabel.string = `金币: ${DataManager.getInstance().getGold()}`;
            this.claimed[index] = true;
            this.saveClaimStatus();
            this.updateUI();
        }
    }

    saveClaimStatus() {
        localStorage.setItem('rebateClaims', JSON.stringify(this.claimed));
    }

    loadClaimStatus() {
        const saved = localStorage.getItem('rebateClaims');
        if (saved) {
            this.claimed = JSON.parse(saved);
        }
    }
}
