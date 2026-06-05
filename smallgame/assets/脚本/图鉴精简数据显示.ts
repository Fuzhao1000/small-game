import { _decorator, Component, Label, Sprite, SpriteFrame } from 'cc';
import { CharacterTemplates } from './角色模版表';

const { ccclass, property } = _decorator;

@ccclass('CharacterDetail1')
export class CharacterDetail1 extends Component {
    @property(Label)
    nameLabel: Label = null!;

    @property(Label)
    rarityLabel: Label = null!;

    @property(Label)
    hpLabel: Label = null!;

    @property(Label)
    attackLabel: Label = null!;

    @property(Label)
    manaLabel: Label = null!;

    @property(Label)
    defenseLabel: Label = null!;

    @property({ type: [Label] })
    skillsLabels: Label[] = [];

   

    private characterSprites: { [name: string]: SpriteFrame } = {}; // 如果你有头像，可手动填充

    /**
     * 通过名字显示角色详情
     */
    public showDetailByName(name: string) {
        const data = CharacterTemplates[name];
        this.node.active = true;
        if (!data) {
            console.warn(`图鉴中未找到角色：${name}`);
            return;
        }

        this.nameLabel.string = `名称：${name}`;
        this.rarityLabel.string = `稀有度：${data.rarity ?? '-'}`;
        this.hpLabel.string = `生命：${data.hp ?? '-'}`;
        this.attackLabel.string = `攻击：${data.attack ?? '-'}`;
        this.manaLabel.string = `法力：${data.mana ?? '-'}`;
        this.defenseLabel.string = `防御：${data.defense ?? '-'}`;
        if (this.skillsLabels && data.skills) {
            for (let i = 0; i < this.skillsLabels.length; i++) {
                const label = this.skillsLabels[i];
                if (label) {
                    label.string = data.skills[i] ?? ''; // 有技能就显示，没有就清空
                }
            }
        }

        // 如果你有头像资源
        if (this.characterSprites && this.sprite) {
            this.characterSprites.spriteFrame = this.sprite;
        }
    }
}
