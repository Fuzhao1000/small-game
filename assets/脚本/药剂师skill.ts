import { BattleState } from './局内敌我双方精灵统一';
import { BattleCharacter } from './局内角色数据';
import { BattleUIManager } from './局内数据刷新1-2'; 
import { EnemyData } from './1-2敌方数据';
import { BattleManager } from './fightingprogress1-2';

export class SkillSystem {

    /**
     * 使用技能
     * @param index 技能在角色技能列表中的索引
     * @returns 是否释放成功
     */
    static useSkill(index: number): boolean {
        const player = BattleState.player;
        const enemy = BattleState.enemy;


        const skillStr = player.skills[index];



        // 拆分技能字符串
        const [name, effectPart, costPart] = skillStr.split('\n').map(s => s.trim());
        const costMatch = costPart?.match(/法力消耗：(\d+)/);
        const manaCost = costMatch ? parseInt(costMatch[1]) : 0;

        if (player.currentMana < manaCost) {
            console.warn('法力不足');
            return false;
        }

        // 消耗法力
        player.currentMana -= manaCost;

        // 实际处理技能效果
        if (name === '治愈药剂') {
            // 添加一个持续状态每回合结束恢复15%最大生命
            player.buffs = player.buffs || [];  // 初始化数组
            player.buffs.push('治愈药剂:每回合恢复15%生命');
            player.buffs.push('法力祝福:每回合50%概率+1法力上限');
            // 每回合结束50%几率+1上限法力

        } else if (name === '剧毒药剂') {
            // 造成伤害
            const percent = 50;
            const rawDamage = Math.floor(player.currentAttack * percent / 100);
            const actualDamage = Math.max(0, rawDamage * (1 - EnemyData.defense / 100));

            EnemyData.currentHp = Math.max(0, EnemyData.currentHp - actualDamage);
         
            // 添加中毒层数（如果没有就初始化）
            enemy.debuffs = enemy.debuffs || [];
            enemy.debuffs.push('中毒:每回合1%当前生命值伤害');
        }


            // 更新 UI（如果你有 BattleUIManager 来负责刷新界面）
            handleEnemyDebuffs(enemy);
            handlePlayerBuffs(player);
        BattleUIManager?.updateAll?.();
      


            return true;
        
    }


}

function handlePlayerBuffs(player: BattleCharacter) {
    player.buffs?.forEach(buff => {
        if (buff.startsWith('治愈药剂')) {
            const heal = Math.floor(player.baseHp * 0.15);
            player.currentHp = Math.min(player.currentHp + heal, player.baseHp);
        } else if (buff.startsWith('法力祝福')) {
            if (Math.random() < 0.5) {
                player.baseMana += 1;
            }
        }
    });
}

function handleEnemyDebuffs(enemy: BattleCharacter) {
    enemy.debuffs?.forEach(debuff => {
        if (debuff.startsWith('中毒')) {
            
            const poisonStacks = (enemy as any).poisonStacks || 0;
            const damage = Math.floor(enemy.currentHp * 0.01 * poisonStacks * (1 - enemy.currentDefense / 100));
            enemy.currentHp = Math.max(0, enemy.currentHp - damage);
        }
    });

    // 判断敌人是否死亡
    if (enemy.currentHp <= 0) {
        enemy.isAlive = false;
        BattleManager.showVictoryUI();
    }
}


