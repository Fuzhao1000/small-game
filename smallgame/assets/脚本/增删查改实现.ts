import { _decorator, Component, Label, EditBox, Button, Node, Color,Sprite, SpriteFrame, UITransform, Size } from 'cc';
import { DataManager } from './DataManager';
const { ccclass, property } = _decorator;

@ccclass('DeveloperPanel')
export class DeveloperPanel extends Component {
    @property(Label) usernameLabel: Label = null!;
    @property(EditBox) goldInput: EditBox = null!;
    @property(EditBox) diamondInput: EditBox = null!;
    @property(EditBox) levelInput: EditBox = null!;
    @property(Node) spiritListContainer: Node = null!;

    @property(Button) updateGoldBtn: Button = null!;
    @property(Button) updateDiamondBtn: Button = null!;
    @property(Button) updateLevelBtn: Button = null!;

    start() {
        const dm = DataManager.getInstance();
        this.usernameLabel.string = `账号：${localStorage.getItem("username") || "未知"}`;
        this.goldInput.string = dm.getGold().toString();
        this.diamondInput.string = dm.getDiamonds().toString();
        this.levelInput.string = dm.getLevel().toString();

        this.updateGoldBtn.node.on('click', () => {
            dm.setGold(parseInt(this.goldInput.string));
            this.goldInput.string = dm.getGold().toString();
        });

        this.updateDiamondBtn.node.on('click', () => {
            dm.setDiamonds(parseInt(this.diamondInput.string));
            this.diamondInput.string = dm.getDiamonds().toString();
        });

        this.updateLevelBtn.node.on('click', () => {
            dm.setLevel(parseInt(this.levelInput.string));
            this.levelInput.string = dm.getLevel().toString();
        });

        this.refreshSpirits();
    }

    refreshSpirits() {
        const dm = DataManager.getInstance();
        const allSpirits = dm.getCollectedSpirits(); // [{ name: xxx, level: xx }, ...]

        this.spiritListContainer.removeAllChildren();

        allSpirits.forEach(spirit => {
            const node = new Node();
            const label = node.addComponent(Label);
            label.string = `${spirit.name} 等级：${spirit.count}`;
            label.color = Color.RED;
            const upgradeBtn = new Node('升级按钮');
            upgradeBtn.addComponent(UITransform).setContentSize(new Size(80, 40));

            const upgradeSprite = upgradeBtn.addComponent(Sprite);
            upgradeSprite.color = new Color(0, 0, 0); // 绿色背景

            const upgradeButton = upgradeBtn.addComponent(Button);
            upgradeButton.transition = Button.Transition.SCALE;

            const upgradeLabelNode = new Node('升级文字');
            upgradeLabelNode.setParent(upgradeBtn);
            upgradeLabelNode.addComponent(UITransform).setContentSize(new Size(80, 40));

            const upgradeLabel = upgradeLabelNode.addComponent(Label);
            upgradeLabel.string = '升级';
            upgradeLabel.color = Color.RED;
            upgradeLabel.fontSize = 40;
            upgradeLabel.lineHeight = 40;
            upgradeLabelNode.setPosition(0, 0);

            upgradeBtn.setPosition(300, 0);
            upgradeBtn.on(Button.EventType.CLICK, () => {
                dm.levelUpSpirit(spirit.name);
                this.refreshSpirits();
            }, this);
            const deleteBtn = new Node('删除按钮');
            deleteBtn.addComponent(UITransform).setContentSize(new Size(80, 40)); // 设置大小

            // 添加背景 Sprite
            const sprite = deleteBtn.addComponent(Sprite);
            sprite.color = new Color(0, 0, 0); // 红色背景

            // 添加按钮组件
            const button = deleteBtn.addComponent(Button);
            button.transition = Button.Transition.SCALE;

            // 创建 Label 子节点
            const labelNode = new Node('Label');
            labelNode.setParent(deleteBtn); // 设置为按钮的子节点

            const labelTransform = labelNode.addComponent(UITransform);
            labelTransform.setContentSize(new Size(80, 40)); // 确保尺寸匹配

            const deleteLabel = labelNode.addComponent(Label);
            deleteLabel.string = '删除';
            deleteLabel.color = Color.RED;
            deleteLabel.fontSize = 40;
            deleteLabel.lineHeight = 40;
            labelNode.setPosition(0, 0); // 居中显示

            // 设置按钮位置
            deleteBtn.setPosition(400, 0);

            // 按钮点击事件
            deleteBtn.on(Button.EventType.CLICK, () => {
                dm.deleteSpirit(spirit.name);
                this.refreshSpirits();
            }, this);

            node.addChild(upgradeBtn);
            node.addChild(deleteBtn);
            this.spiritListContainer.addChild(node);
        });
    }
}

