import { BattleCharacter } from './局内角色数据';
import { BattleState } from './局内敌我双方精灵统一';
import { BattleManager } from './fightingprogress1-2';

export class BattleUIManager {
    static battleManager: BattleManager;

    static init(manager: BattleManager) {
        this.battleManager = manager;
    }

    static updateAll() {
        this.battleManager.displayPlayer(BattleState.player);
        this.battleManager.displayEnemy();
    }
}

