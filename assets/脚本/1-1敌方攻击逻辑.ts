import { BattleState } from './局内敌我双方精灵统一';
import { EnemyData } from './1-1敌方数据';
import { BattleUIManager } from './局内数据刷新';
import { _decorator, Component, Sprite, Label, ProgressBar,Node } from 'cc';
import { BattleManager } from './fightprogress';
const { ccclass, property } = _decorator;
export class BattleSystem {


    static enemyTurn() {
        const enemy = EnemyData;
        const player = BattleState.player;

        if (!enemy || !player || !player.isAlive) return;

        // 随机选择一个技能
        const randomIndex = Math.floor(Math.random() * enemy.skills.length);
        const chosenSkill = enemy.skills[randomIndex];

        console.log(`敌方使用技能：${chosenSkill}`);

        switch (chosenSkill) {
            case '造成3次30%攻击力的伤害':
                for (let i = 0; i < 3; i++) {
                    const damage = Math.floor(enemy.attack * 0.3);
                    player.currentHp = Math.max(0, player.currentHp - damage);
                }
                
                break;

            case '造成50%攻击力的伤害，+10防御':
                const damage = Math.floor(enemy.attack * 0.5);
                player.currentHp = Math.max(0, player.currentHp - damage);
                enemy.defense += 10; // 临时加防御
                
                break;
        }

        // 判断是否死亡
        if (player.currentHp <= 0) {
            player.isAlive = false;
            console.log('玩家阵亡');
            BattleManager.showDefeatUI(); 
            
            
        }
        player.currentMana = player.baseMana;
        // 刷新UI
        BattleUIManager.updateAll();
    }
}
