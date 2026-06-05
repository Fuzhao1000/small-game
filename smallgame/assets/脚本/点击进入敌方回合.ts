import { _decorator, Component } from 'cc';
import { BattleSystem } from './1-1敌方攻击逻辑';

const { ccclass } = _decorator;

@ccclass('EndTurnButtonHandler')
export class EndTurnButtonHandler extends Component {
    onClick() {
        
        BattleSystem.enemyTurn();  // 敌方回合逻辑
        
    }
}

