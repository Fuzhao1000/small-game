
import { _decorator, Component, SpriteFrame, Button } from 'cc';
import { OwnedCharacter } from './DataManager';
import { CharacterDetail } from './精灵详情显示';

const { ccclass, property } = _decorator;

@ccclass('CardButton')
export class CardButton extends Component {

    @property({ type: CharacterDetail })
    detailPanel: CharacterDetail | null = null;

    private character: OwnedCharacter | null = null;
    private spriteFrame: SpriteFrame | null = null;

    // 用来设置角色和图片（外部调用）
    public init(character: OwnedCharacter, sprite: SpriteFrame | null) {
        this.character = character;
        this.spriteFrame = sprite;
    }

    // 点击按钮时调用
    public onClickShowDetail() {
        if (this.character && this.detailPanel) {
            this.detailPanel.showDetail(this.character, this.spriteFrame);
        }
    }
}
