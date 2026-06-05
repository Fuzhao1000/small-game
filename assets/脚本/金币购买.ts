import { _decorator, Component, Label, Button, find } from 'cc';
import { DataManager } from './DataManager';
import { CharacterTemplates } from './角色模版表';
import { GoldDisplay } from './刷新金币';

const { ccclass, property } = _decorator;

@ccclass('ShopItem')
export class ShopItem extends Component {
    @property(Label)
    nameAndPriceLabel: Label = null!;

    @property(Button)
    buyButton: Button = null!;

    @property(Label)
    messageLabel: Label = null!;

    @property({ tooltip: "精灵名字（必须与角色模板一致）" })
    characterName: string = '';

    private characterPrice: number = 0;
    private rarity: number = 0;

    start() {
        const template = CharacterTemplates[this.characterName];
        if (!template) {
            console.warn(`找不到角色模板：${this.characterName}`);
            return;
        }

        this.rarity = template.rarity;

        // 设置价格
        switch (this.rarity) {
            case 3: this.characterPrice = 500; break;
            case 4: this.characterPrice = 1500; break;
            case 5: this.characterPrice = 2500; break;
            default: this.characterPrice = 999; break;
        }

        this.nameAndPriceLabel.string = `${this.characterName}\n价格：${this.characterPrice}`;
        this.buyButton.node.on('click', this.buyCharacter, this);
    }

    buyCharacter() {
        const dm = DataManager.getInstance();

        if (dm.getGold() >= this.characterPrice) {
            dm.deGold(this.characterPrice);
            dm.addCharacter(this.characterName, this.rarity);
            this.showMessage(`购买成功：${this.characterName}，剩余金币：${dm.getGold()}`);

            const goldDisplay = find('Canvas/GoldDisplay')?.getComponent(GoldDisplay);
            goldDisplay?.updateGold();
            console.log('goldDisplay node:', find('Canvas/GoldDisplay'));
            console.log('goldDisplay comp:', goldDisplay);
            console.log('Canvas:', find('Canvas'));
        } else {
            this.showMessage("金币不足！");
        }
    }
    private showMessage(text: string) {
        this.messageLabel.string = text;

        this.scheduleOnce(() => {
            this.messageLabel.string = '';
        }, 2);
    }
}
