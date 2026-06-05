import { BattleState } from './局内敌我双方精灵统一';
import { EnemyData } from './1-2敌方数据';
import { BattleUIManager } from './局内数据刷新1-2';
import { _decorator, Component, Sprite, Label, ProgressBar, Node } from 'cc';
import { BattleManager } from './fightingprogress1-2';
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
            case '获得20最大生命值，+5攻击':
                enemy.maxHp += 20;
                enemy.currentHp += 20; // 同时增加当前生命值
                enemy.attack += 5;

                break;

            case '造成（50%攻击力+10%当前生命值）的伤害':
                let damage = Math.floor(enemy.attack * 0.5);
                damage += Math.floor(enemy.currentHp * 0.1);
                player.currentHp = Math.max(0, player.currentHp - damage);
               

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
