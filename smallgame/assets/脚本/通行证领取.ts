import { _decorator, Component, Button, Label, Enum, CCInteger } from 'cc';
import { DataManager } from './DataManager'; // 请确保路径正确
const { ccclass, property } = _decorator;

enum RewardType {
    Gold = 0,
    Diamond = 1
}

@ccclass('LevelRewardButton')
export class LevelRewardButton extends Component {
    @property({ type: CCInteger })
    requiredLevel: number = 1;

    @property({ type: Enum(RewardType) })
    rewardType: RewardType = RewardType.Gold;

    @property({ type: CCInteger })
    rewardAmount: number = 0;

    @property(Label)
    label: Label = null!;

    private claimed: boolean = false;

    onLoad() {
        this.node.getComponent(Button)!.node.on(Button.EventType.CLICK, this.onClick, this);
        this.updateState();
    }

    updateState() {
        const dm = DataManager.getInstance();
        const playerLevel = dm.getLevel();
        let claimedLevels = dm.getClaimedLevelRewards();

        // 🛠 可选：自动清理超过当前等级的记录
        claimedLevels = claimedLevels.filter(lv => lv <= playerLevel);
        dm.setClaimedLevelRewards(claimedLevels);

        this.claimed = claimedLevels.includes(this.requiredLevel);

        const btn = this.node.getComponent(Button)!;

        if (playerLevel < this.requiredLevel) {
            // 等级不足 -> 强制锁定
            btn.interactable = false;
            this.label.string = '锁定';
        } else if (this.claimed) {
            btn.interactable = false;
            this.label.string = '已领取';
        } else {
            btn.interactable = true;
            this.label.string = '领取';
        }
    }

    onClick() {
        if (this.claimed) return;

        // 发奖励
        if (this.rewardType === RewardType.Gold) {
            DataManager.getInstance().addGold(this.rewardAmount);
        } else {
            DataManager.getInstance().addDiamonds(this.rewardAmount);
        }

        // 标记为已领取
        const claimed = DataManager.getInstance().getClaimedLevelRewards();
        claimed.push(this.requiredLevel);
        DataManager.getInstance().setClaimedLevelRewards(claimed);

        this.updateState();
    }
}

