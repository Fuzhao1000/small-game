import {
    _decorator, Component, Node, Prefab, instantiate,
    Label, Sprite, SpriteFrame, ScrollView, Color
} from 'cc';
import { CharacterInfo } from './CharacterInfo';
import { CharacterTemplates } from './角色模版表';
import { DataManager } from './DataManager';
//import { CharacterDetail } from './精灵详情显示';
import { CharacterDetail1 } from './图鉴精简数据显示';

const { ccclass, property } = _decorator;

@ccclass('PokedexDisplay')
export class PokedexDisplay extends Component {

    @property({ type: Prefab })
    spiritPrefab: Prefab | null = null;

    @property({ type: Node })
    cardGroup: Node | null = null;

    @property({ type: CharacterDetail1 })
    detailPanel1: CharacterDetail1 | null = null;

    @property({ type: [CharacterInfo] })
    star3Sprites: CharacterInfo[] = [];

    @property({ type: [CharacterInfo] })
    star4Sprites: CharacterInfo[] = [];

    @property({ type: [CharacterInfo] })
    star5Sprites: CharacterInfo[] = [];

    onLoad() {
        this.displayAllCharacters();
    }

    private displayAllCharacters() {
        const ownedNames = DataManager.getInstance().getOwnedCharacters().map(c => c.name);
        this.cardGroup?.removeAllChildren();

        for (const name in CharacterTemplates) {
            const characterData = CharacterTemplates[name];
            const isOwned = ownedNames.indexOf(name) !== -1;
            const sprite = this.getCharacterSprite(name, characterData.rarity);

            const cardNode = instantiate(this.spiritPrefab);

            // 设置图片
            const spriteNode = cardNode.getComponentInChildren(Sprite);
            if (spriteNode) {
                spriteNode.spriteFrame = sprite;
                spriteNode.color = isOwned ? Color.WHITE : new Color(100, 100, 100); // 未拥有设为灰色
            }

            // 设置名字
            const labelNode = cardNode.getComponentInChildren(Label);
            if (labelNode) {
                labelNode.string = isOwned ? name : '???';
                if (!isOwned) labelNode.color = new Color(128, 128, 128);
            }

            // 设置点击事件
            const buttonNode = cardNode.getChildByName('Button');
            if (buttonNode ) {
                buttonNode.on(Node.EventType.TOUCH_END, () => {
                    if (this.detailPanel1) {
                       
                        this.detailPanel1.showDetailByName(name);
                        console.log("123");
                    }
                }, this);
            }

            this.cardGroup?.addChild(cardNode);
        }
    }

    private getCharacterSprite(name: string, rarity: number): SpriteFrame | null {
        let list: CharacterInfo[] = [];

        switch (rarity) {
            case 3: list = this.star3Sprites; break;
            case 4: list = this.star4Sprites; break;
            case 5: list = this.star5Sprites; break;
            default: return null;
        }

        return list.find(entry => entry.name === name)?.sprite || null;
    }

}
