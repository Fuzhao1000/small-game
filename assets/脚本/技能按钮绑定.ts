import { _decorator, Component, Button } from 'cc';
import { SkillSystem } from './猫猫skill';

const { ccclass, property } = _decorator;

@ccclass('SkillButtonHandler')
export class SkillButtonHandler extends Component {
    @property
    skillIndex: number = 1;

    onClick() {
        SkillSystem.useSkill(this.skillIndex);
    }
}
