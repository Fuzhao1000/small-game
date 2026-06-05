import { BattleState } from './局内敌我双方精灵统一';
import { BattleCharacter } from './局内角色数据';
import { BattleUIManager } from './局内数据刷新'; // 显示变化用（可选）
import { EnemyData } from './1-1敌方数据';
import { BattleManager } from './fightprogress';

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
        const [name,effectPart, costPart] = skillStr.split('\n').map(s => s.trim());
        const costMatch = costPart?.match(/法力消耗：(\d+)/);
        const manaCost = costMatch ? parseInt(costMatch[1]) : 0;
        
        if (player.currentMana < manaCost) {
            console.warn('法力不足');
            return false;
        }

        // 消耗法力
        player.currentMana -= manaCost;

        // 实际处理技能效果
        if (effectPart.includes('攻击+')) {
            // 例："猫猫魔法阵\n攻击+15，生命+20%"
            const atkMatch = effectPart.match(/攻击\+(\d+)/);
            const hpPercentMatch = effectPart.match(/生命\+(\d+)%/);
            
            if (atkMatch) {
                player.currentAttack += parseInt(atkMatch[1]);
                
            }
            if (hpPercentMatch) {
                const bonusHp = Math.floor(player.baseHp * parseInt(hpPercentMatch[1]) / 100);
                player.baseHp += bonusHp; // 增加最大生命值
                player.currentHp += bonusHp; // 当前生命值也同步提升
            }


        } else if (effectPart.includes('造成')) {
            // 例："魔法毛球\n造成50%攻击力的伤害"
            const dmgPercentMatch = effectPart.match(/造成(\d+)%攻击力/);
            
            if (dmgPercentMatch) {
                const percent = parseInt(dmgPercentMatch[1]);
                const rawDamage = Math.floor(player.currentAttack * percent / 100);
                const actualDamage = Math.max(0, rawDamage * (1 - EnemyData.defense / 100));
                
                EnemyData.currentHp = Math.max(0, EnemyData.currentHp - actualDamage);
                console.log(EnemyData.currentHp);
                if (EnemyData.currentHp <= 0) {
                    enemy.isAlive = false;
                
                    BattleManager.showVictoryUI();
                }
            }
        }

        // 更新 UI（如果你有 BattleUIManager 来负责刷新界面）
        BattleUIManager?.updateAll?.();

        return true;
    }
}
