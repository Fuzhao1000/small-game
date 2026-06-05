import {
    _decorator, Component, Node, Prefab, instantiate,
    Label, Sprite, SpriteFrame, ScrollView, Vec3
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

    @property({ type: Node })
    battlePositionNode: Node | null = null;

    private static hasSelected: boolean = false;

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
                const sNode = cardNode.getChildByName("Sprite");
                if (buttonNode) {
                    

                    buttonNode.on(Node.EventType.TOUCH_END, () => {
                        
                            if (this.battlePositionNode.children.length > 0) {
                                console.log("已经有一个出战精灵了");
                                return;
                            }

                            // 从旧的父节点中移除
                            sNode.removeFromParent();

                            // 添加到出战容器节点中
                            this.battlePositionNode!.addChild(sNode);

                            // 设置位置
                            sNode.setPosition(0, 0, 0);
                        DataManager.getInstance().selectedCharacter = character;
                        DataManager.getInstance().selectedSprite = sprite;

                            this.addCancelListener(sNode);
                        
                    }, this);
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
    private addCancelListener(sNode: Node) {
        sNode.once(Node.EventType.TOUCH_END, () => {
            // 将节点从 battlePositionNode 移回 cardGroup
            sNode.removeFromParent();
            this.cardGroup!.addChild(sNode);

            // 设置位置回默认（可用 random 或原始位置逻辑）
            const defaultX = 0; // 你也可以记录原始位置
            const defaultY =0 ;
            sNode.setPosition(defaultX, defaultY, 0);

            // 恢复再次点击可以重新上场
            this.displayCharacters();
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

    

}