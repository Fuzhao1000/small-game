import { _decorator, Component, Label, Button } from 'cc';
import { DataManager } from './DataManager';
const { ccclass, property } = _decorator;

@ccclass('TaskRewardItem')
export class TaskRewardItem extends Component {
    @property(Label)
    conditionLabel: Label = null!;

    @property(Label)
    rewardLabel: Label = null!;

    @property(Button)
    claimButton: Button = null!;

    @property
    rewardType: number = 0; // 0: 金币, 1: 钻石

    @property
    rewardAmount: number = 0;

    @property
    requiredValue: number = 0;

    @property
    conditionType: string = '';
    // 类型：'level' | 'maxGold' | 'maxDiamond' | 'spiritCount' | 'stage1-1' | 'stage1-2'

    claimed: boolean = false;

    start() {
        this.claimButton.node.on(Button.EventType.CLICK, this.onClaim, this);
        this.checkCondition();
    }

    update() {
        if (!this.claimed) this.checkCondition(); // 实时检查条件
    }

    checkCondition() {
        let conditionMet = false;
        const dm = DataManager.getInstance();

        switch (this.conditionType) {
            case 'level':
                conditionMet = dm.getLevel() >= this.requiredValue;
                break;
            case 'maxGold':
                conditionMet = dm.getGold() >= this.requiredValue;
                break;
            case 'maxDiamond':
                conditionMet = dm.getDiamonds() >= this.requiredValue;
                break;
            case 'spiritCount':
              
                break;
            case 'stage1-1':
                conditionMet = dm.hasClearedStage('1-1');
                break;
            case 'stage1-2':
                conditionMet = dm.hasClearedStage('1-2');
                break;
            default:
                break;
        }

        this.claimButton.interactable = conditionMet && !this.claimed;
    }

    onClaim() {
        if (this.claimed) return;

        const dm = DataManager.getInstance();
        if (this.rewardType === 0) {
            dm.addGold(this.rewardAmount);
        } else {
            dm.addDiamonds(this.rewardAmount);
        }

        this.rewardLabel.string = '已领取';
        this.claimed = true;
        this.claimButton.interactable = false;
    }
}

