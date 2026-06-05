import { _decorator, Component, Label, Sprite, SpriteFrame, Node } from 'cc';
import { OwnedCharacter } from './DataManager';
import { CharacterTemplates } from './角色模版表';

const { ccclass, property } = _decorator;

@ccclass('CharacterDetail')
export class CharacterDetail extends Component {

    @property({ type: Label })
    levelLabel: Label | null = null;

    @property({ type: Label })
    nameLabel: Label | null = null;

    @property({ type: Label })
    hpLabel: Label | null = null;

    @property({ type: Label })
    attackLabel: Label | null = null;

    @property({ type: Label })
    manaLabel: Label | null = null;

    @property({ type: Label })
    defenseLabel: Label | null = null;

    @property({ type: [Label] })
    skillsLabels: Label[] = [];



    @property({ type: Sprite })
    characterSprite: Sprite | null = null;

    /**
     * 显示角色详情
     * @param character 玩家拥有的角色数据
     * @param sprite 精灵图
     */
    public showDetail(character: OwnedCharacter, sprite: SpriteFrame | null): void {
        const template = CharacterTemplates[character.name];
        if (!template) {
            console.warn(`找不到角色模板: ${character.name}`);
            return;
        }

        if (this.levelLabel) this.levelLabel.string = `等级: ${character.count ?? 1}`;
        if (this.nameLabel) this.nameLabel.string = `名称: ${character.name}`;
        if (this.hpLabel) this.hpLabel.string = `生命: ${template.hp}`;
        if (this.attackLabel) this.attackLabel.string = `攻击: ${template.attack}`;
        if (this.manaLabel) this.manaLabel.string = `法力: ${template.mana}`;
        if (this.defenseLabel) this.defenseLabel.string = `防御: ${template.defense}`;
        if (this.skillsLabels && template.skills) {
            for (let i = 0; i < this.skillsLabels.length; i++) {
                const label = this.skillsLabels[i];
                if (label) {
                    label.string = template.skills[i] ?? ''; // 有技能就显示，没有就清空
                }
            }
        }


        // 设置图片
        if (this.characterSprite && sprite) {
            this.characterSprite.spriteFrame = sprite;
        }

        // 显示详情面板（如果有的话）
        this.node.active = true;
    }

   
}
