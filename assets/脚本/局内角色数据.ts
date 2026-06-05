import { SpriteFrame } from 'cc';

export interface BattleCharacter {
    name: string;

    // 初始值（可选保留，用于显示或重置）
    baseHp: number;
    baseAttack: number;
    baseMana: number;
    baseDefense: number;

    // 当前值（在战斗中会变化）
    currentHp: number;
    currentAttack: number;
    currentMana: number;
    currentDefense: number;

    // 技能（从模板加载）
    skills: string[];

    // 精灵图片（可用于界面显示）
    sprite: SpriteFrame | null;

    // 状态效果（可拓展）
    buffs?: string[];
    debuffs?: string[];

    // 其他可能用到的字段
    isAlive?: boolean;
    level?: number;
}

