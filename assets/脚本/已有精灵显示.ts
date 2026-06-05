import {
    _decorator, Component, Node, Prefab, instantiate,
    Label, Sprite, SpriteFrame, ScrollView
} from 'cc';
import { DataManager } from './DataManager';
import { CharacterInfo } from './CharacterInfo';
import { CharacterTemplates } from './角色模版表';
import { CharacterDetail } from './精灵详情显示';
import { CardButton } from './点击进入精灵详情界面';


const { ccclass, property } = _decorator;

@ccclass('CharacterDisplay')
export class CharacterDisplay extends Component {

    @property({ type: [CharacterInfo] })
    star3Sprites: CharacterInfo[] = [];

    @property({ type: [CharacterInfo] })
    star4Sprites: CharacterInfo[] = [];

    @property({ type: [CharacterInfo] })
    star5Sprites: CharacterInfo[] = [];

    @property({ type: Prefab })
    spiritPrefab: Prefab | null = null;

    @property({ type: Node })
    cardGroup: Node | null = null;

    @property({ type: CharacterDetail })
    detailPanel: CharacterDetail | null = null;

    @property({ type: ScrollView })
    scrollViewNode: ScrollView | null = null;

    onLoad() {
        this.displayCharacters();
    }

    private displayCharacters() {
        const characters = DataManager.getInstance().getOwnedCharacters();
        this.cardGroup?.removeAllChildren();


        characters.forEach(character => {
            const cardNode = instantiate(this.spiritPrefab);

            // 设置图片
            const sprite = this.getCharacterSprite(character.name, character.rarity);
            const spriteNode = cardNode.getComponentInChildren(Sprite);
            if (spriteNode && sprite) {
                spriteNode.spriteFrame = sprite;
                const buttonNode = cardNode.getChildByName("Button");
                if (buttonNode) {
                    buttonNode.on(Node.EventType.TOUCH_END, () => {
                        console.log("点击按钮成功！");
                        if (this.detailPanel) {
                            this.detailPanel.showDetail(character, sprite);
                        }
                    }, this);

                } else {
                    console.warn("找不到 button 节点");
                }
            }

            // 设置名字
            const labelNode = cardNode.getComponentInChildren(Label);
            if (labelNode) {
                labelNode.string = character.name;
            }


            this.cardGroup?.addChild(cardNode);
            cardNode.setPosition(80, -500, 0);


        });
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

    public onSpiritClicked(event: Event, customData: string) {
        const character = DataManager.getInstance().getOwnedCharacters().find(c => c.name === customData);
        if (!character) return;

        const sprite = this.getCharacterSprite(character.name, character.rarity);
        if (this.detailPanel) {
            this.detailPanel.showDetail(character, sprite);
        }
    }

}