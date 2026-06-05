import { _decorator, Component, Prefab, instantiate, Node, Sprite, Label } from 'cc';
import { DataManager } from './DataManager';
import { CharacterInfo } from './CharacterInfo';
const { ccclass, property } = _decorator;

@ccclass('BagDisplay')
export class BagDisplay extends Component {
    @property(Prefab)
    bagItemPrefab: Prefab = null!;

    @property(Node)
    contentNode: Node = null!;  // ScrollView 下的 content 节点

    @property([CharacterInfo])
    itemTemplates: CharacterInfo[] = []; // 道具模板列表，用于获取图片

    onEnable() {
        this.refreshBag();
    }

    refreshBag() {
        this.contentNode.removeAllChildren();
        DataManager.getInstance().loadBagFromStorage();
        const bag = DataManager.getInstance().getAllItems(); // 获取所有道具数据
        

        for (const itemName in bag) {
            const count = bag[itemName];
            const itemNode = instantiate(this.bagItemPrefab);
            const spriteComp = itemNode.getComponentInChildren(Sprite);
            const labelComp = itemNode.getComponentInChildren(Label);

            // 从模板中找到对应道具的图片
            const template = this.itemTemplates.find(i => i.name === itemName);
            if (template && spriteComp) {
                spriteComp.spriteFrame = template.sprite;
            }

            if (labelComp) {
                labelComp.string = `${itemName} x${count}`;
            }

            this.contentNode.addChild(itemNode);
        }
    }
}
