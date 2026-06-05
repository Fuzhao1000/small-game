import { _decorator, Component, Node, Button, Label } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('RewardController')
export class RewardController extends Component {

    @property(Node)
    claimButton: Node | null = null;

    @property(Node)
    targetNode: Node | null = null;

    private claimKey2: string = "reward_claimed2"; // 存储标记

    start() {
        if (!this.claimButton) return;

        const btn = this.claimButton.getComponent(Button);
        const label = this.claimButton.getComponent(Label);

        // 进入场景时检查是否已经领取过
        const claimed = localStorage.getItem(this.claimKey2);
        if (claimed === "true") {
            // 已领取
            if (label) label.string = "已领取";
            if (btn) btn.interactable = false;
            if (this.targetNode) this.targetNode.active = false;
        } else {
            // 还没领取 -> 注册点击事件
            this.claimButton.on('click', () => {
                localStorage.setItem(this.claimKey2, "true"); // 保存状态

                if (label) label.string = "已领取";
                if (btn) btn.interactable = false;
                if (this.targetNode) this.targetNode.active = false;
            });
        }
    }
}
