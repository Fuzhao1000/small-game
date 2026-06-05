import {
    _decorator, Component, Prefab, Node, Label, Layout, Button,
    instantiate, NodeEventType, Vec3
} from 'cc';
import { Card } from './抽抽抽'; // 引用 Card
import { DataManager } from './DataManager';

const { ccclass, property } = _decorator;

@ccclass('LotteryManager')
export class LotteryManager extends Component {

    @property({ type: Prefab })
    cardPrefab: Prefab | null = null;

    @property({ type: Node })
    cardGroup: Node | null = null;

    @property({ type: Label })
    countLabel: Label | null = null;

    @property({ type: Label })
    warnLabel: Label | null = null;

    @property({ type: Button })
    deckButton: Button | null = null;

    @property({ type: Button })
    tenDrawButton: Button | null = null;

    @property({ type: Button })
    flipAllButton: Button | null = null;

    private cards: Card[] = []; // 保存十张卡

   

    private diamondCost: number = 5; // 单次抽卡消耗

    onLoad() {
        this.updateUI();
        this.setupButtons();
    }

   

    private setupButtons() {
        if (this.deckButton) {
            this.deckButton.node.on(NodeEventType.TOUCH_END, this.drawCards, this);
        }
        if (this.tenDrawButton) {
            this.tenDrawButton.node.on(NodeEventType.TOUCH_END, this.drawTenCards, this);
        }

        if (this.flipAllButton) {
            this.flipAllButton.node.on(NodeEventType.TOUCH_END, this.flipAllCards, this);
        }
    }

    private flipAllCards() {
        for (const card of this.cards) {
            card['onClick'](); // 模拟点击
        }
    }


    private updateUI() {
        if (this.countLabel) {
            this.countLabel.string = `当前钻石：${DataManager.getInstance().getDiamonds()}`;
        }
    }

    private drawCards() {
        if (!this.cardPrefab || !this.cardGroup) return;

        const success = DataManager.getInstance().deDiamonds(this.diamondCost);

        const ljxh = DataManager.getInstance().getljxh();
        console.log(ljxh);

        if (!success) {
            this.warnLabel.string = `钻石不足！`;
            return;
        }

        this.deckButton!.interactable = false;

        this.cardGroup.removeAllChildren();

        const cardNode = instantiate(this.cardPrefab);
        const card = cardNode.getComponent(Card);
        const reward = card?.getRandomReward();
        if (reward) card?.init(this,reward);
        this.cardGroup.addChild(cardNode);
        this.cardGroup.setPosition(-110, 130, 0);
        
        this.updateUI();
    }

    private drawTenCards() {
        if (!this.cardPrefab || !this.cardGroup) return;

        const totalCost = this.diamondCost * 10;
        const success = DataManager.getInstance().deDiamonds(totalCost);

       

        if (!success) {
            this.warnLabel.string = `钻石不足，无法抽取！`;
            return;
        }

        this.deckButton!.interactable = false;
        this.tenDrawButton!.interactable = false;

        this.cardGroup.removeAllChildren();

        this.cards = []; 
        for (let i = 0; i < 10; i++) {
            const cardNode = instantiate(this.cardPrefab);
            const card = cardNode.getComponent(Card);
            const reward = card?.getRandomReward();
            if (reward && card) {
                card.init(this, reward);
                this.cards.push(card);
            }
            this.cardGroup.addChild(cardNode);
            this.cardGroup.setPosition(-335, 348, 0);
        }

        this.cardGroup.getComponent(Layout)?.updateLayout();
        this.updateUI();
    }

    public onCardFlipped() {
        this.cardGroup?.children.forEach(cardNode => {
            const button = cardNode.getComponent(Button);
            if (button) button.interactable = false;
        });

        this.deckButton!.interactable = true;
        this.tenDrawButton!.interactable = true;
    }
}
