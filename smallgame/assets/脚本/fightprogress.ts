import { _decorator, Component, Sprite, Label, ProgressBar,Node } from 'cc';
import { DataManager } from './DataManager';
import { CharacterDetail } from './精灵详情显示';
import { CharacterTemplates } from './角色模版表';
import { BattleCharacter } from './局内角色数据';
import { EnemyData } from './1-1敌方数据';
import { BattleState } from './局内敌我双方精灵统一';
import { BattleUIManager } from './局内数据刷新';
const { ccclass, property } = _decorator;

@ccclass('BattleManager')
export class BattleManager extends Component {
    
    @property(ProgressBar)
    playerHpBar: ProgressBar = null!;

    @property(ProgressBar)
    enemyHpBar: ProgressBar = null!;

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

    @property({ type: Sprite })
    enemySprite: Sprite = null!;

    @property({ type: Label })
    enemyNameLabel: Label = null!;
    @property({ type: Label })
    enemyHpLabel: Label = null!;
    @property({ type: Label })
    enemyAttackLabel: Label = null!;
    @property({ type: Label })
    enemyDefenseLabel: Label = null!;
    @property({ type: [Label] })
    enemySkillLabels: Label[] = [];

    @property({ type: Node })
    defeatUIPanel: Node = null!;
    @property({ type: Node })
    victoryUIPanel: Node = null!;

    static instance: BattleManager; 

    start() {
        BattleUIManager.init(this);
        BattleManager.instance = this;
        const character = DataManager.getInstance().selectedCharacter!;
        const sprite = DataManager.getInstance().selectedSprite;
        const template = CharacterTemplates[character.name];

        const playerData: BattleCharacter = {
            name: character.name,
            baseHp: template.hp,
            currentHp: template.hp,
            baseAttack: template.attack,
            currentAttack: template.attack,
            baseMana: template.mana,
            currentMana: template.mana,
            baseDefense: template.defense,
            currentDefense: template.defense,
            skills: template.skills,
            sprite: sprite,
            buffs: [],
            debuffs: [],
            isAlive: true
        };

        const enemyData: BattleCharacter = {
            name: character.name,
            baseHp: EnemyData.maxHp,
            currentHp: EnemyData.maxHp,
            baseAttack: EnemyData.attack,
            currentAttack: EnemyData.attack,
            baseMana: EnemyData.mana,
            currentMana: EnemyData.mana,
            baseDefense: EnemyData.defense,
            currentDefense: EnemyData.defense,
            skills: EnemyData.skills,
            sprite: null,
            buffs: [],
            debuffs: [],
            isAlive: true
        };

        // 保存到 BattleState
        BattleState.player = playerData;
        BattleState.enemy = enemyData;

        // 显示
        this.displayPlayer(playerData);
        this.displayEnemy();
  
        
    }
    displayEnemy() {
        const enemy = EnemyData;

        this.enemyNameLabel.string = `${enemy.name}`;
        this.enemyHpLabel.string = `${enemy.currentHp.toFixed(1) }/${enemy.maxHp.toFixed(1) }`;
        this.enemyAttackLabel.string = `${enemy.attack.toFixed(1) }`;
        this.enemyDefenseLabel.string = `${enemy.defense.toFixed(1) }`;
        for (let i = 0; i < this.enemySkillLabels.length; i++) {
            const label = this.enemySkillLabels[i];
            label.string = enemy.skills[i] ?? '';
        }
        if (this.enemyHpBar) {
            const ratio = enemy.currentHp / enemy.maxHp;
            this.enemyHpBar.progress = Math.max(0, Math.min(1, ratio));
        }

       
    }

    displayPlayer(character: BattleCharacter) {
        if (this.nameLabel) this.nameLabel.string = character.name;
        if (this.hpLabel) this.hpLabel.string = `${character.currentHp.toFixed(1)}/${character.baseHp.toFixed(1) }`;
        if (this.attackLabel) this.attackLabel.string = `${character.currentAttack.toFixed(1) }`;
        if (this.manaLabel) this.manaLabel.string = `${character.currentMana}`;
        if (this.defenseLabel) this.defenseLabel.string = `${character.currentDefense.toFixed(1) }`;
        if (this.characterSprite && character.sprite) {
            this.characterSprite.spriteFrame = character.sprite;
        }

        for (let i = 0; i < this.skillsLabels.length; i++) {
            const label = this.skillsLabels[i];
            label.string = character.skills[i] ?? '';
        }

        if (this.playerHpBar) {
            const ratio = character.currentHp / character.baseHp;
            this.playerHpBar.progress = Math.max(0, Math.min(1, ratio)); // 限制在0~1
        }
    }

    static showDefeatUI() {
        if (BattleManager.instance?.defeatUIPanel) {
            BattleManager.instance.defeatUIPanel.active = true;
        }
        else {
            console.log("运行失败");
            BattleManager.instance.defeatUIPanel.active = true;
        }
    }

    static showVictoryUI() {
        if (!BattleManager.instance?.victoryUIPanel) return;

        // 延迟 2 秒显示
        setTimeout(() => {
            BattleManager.instance.victoryUIPanel.active = true;
        }, 2000);
    }

}
