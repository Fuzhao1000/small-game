import {
    _decorator, Component, Node, Sprite, SpriteFrame, Label,
    Button, tween, Vec3, NodeEventType,Color
} from 'cc';
import { CharacterInfo } from './CharacterInfo';  // 确保你已经定义了 CharacterInfo 类
import type { LotteryManager } from './LotteryManager';
import { DataManager } from './DataManager';
const { ccclass, property } = _decorator;

@ccclass('Card')
export class Card extends Component {

    @property({ type: SpriteFrame })
    frontTexture: SpriteFrame | null = null;

    @property({ type: SpriteFrame })
    backTexture: SpriteFrame | null = null;

    @property({ type: Label })
    rewardLabel: Label | null = null;

    @property({ type: [CharacterInfo] })
    otherStuff: CharacterInfo[] = [];  // 随机物品池

    @property({ type: [CharacterInfo] })
    star3Characters: CharacterInfo[] = [];

    @property({ type: [CharacterInfo] })
    star4Characters: CharacterInfo[] = [];

    @property({ type: [CharacterInfo] })
    star5Characters: CharacterInfo[] = [];

    private isFlipped: boolean = false;
    private reward: CharacterInfo | null = null;

    private manager: LotteryManager | null = null;

    init(manager: LotteryManager, reward: CharacterInfo | null = null) {
        this.manager = manager;
        this.reward = reward;
        this.resetCard();

        // 注册点击事件
        this.node.off(NodeEventType.TOUCH_END);
        this.node.on(NodeEventType.TOUCH_END, this.onClick, this);
    }

    private resetCard() {
        this.isFlipped = false;
        this.node.setScale(Vec3.ONE);

        const front = this.node.getChildByName('Front');
        const back = this.node.getChildByName('Back');

        if (front) front.active = false;
        if (back) back.active = true;

        if (this.rewardLabel) {
            this.rewardLabel.string = '';
        }

        const button = this.getComponent(Button);
        if (button) button.interactable = true;
    }

    private onClick() {
        if (this.isFlipped || !this.manager) return;

        const button = this.getComponent(Button);
        if (button) button.interactable = false;

        this.flipCard();
        this.manager?.onCardFlipped();
    }

    private flipCard() {
        this.isFlipped = true;

        const front = this.node.getChildByName('Front');
        const back = this.node.getChildByName('Back');

        tween(this.node)
            .to(0.3, { scale: new Vec3(0, 1.2, 1) }, { easing: 'sineInOut' })
            .call(() => {
                if (front && this.reward) {
                    front.active = true;
                    front.getComponent(Sprite)!.spriteFrame = this.reward!.sprite;  // 直接替换正面纹理
                }
                if (back) back.active = false;
                this.node.setScale(new Vec3(0, 1.2, 1));

                // 更新奖励显示内容
                if (this.rewardLabel && this.reward) {
                    this.rewardLabel.string = this.reward.name;
                    if (this.reward.rarity == 0) {
                        this.rewardLabel.color = Color.GREEN;
                        if (this.reward.name=="金币*128") {
                            DataManager.getInstance().addGold(128);
                            
                        }
                        if (this.reward.name == "香蕉") {
                            DataManager.getInstance().addItem(this.reward.name, 1);

                        }
                        if (this.reward.name == "苹果") {
                            DataManager.getInstance().addItem(this.reward.name, 1);

                        }
                        if (this.reward.name == "菠萝") {
                            DataManager.getInstance().addItem(this.reward.name, 1);

                        }
                        if (this.reward.name == "西瓜") {
                            DataManager.getInstance().addItem(this.reward.name, 1);

                        }
                    }
                    if (this.reward.rarity > 0) {
                        if (this.reward.rarity == 3) { this.rewardLabel.color = Color.BLUE; }
                        if (this.reward.rarity == 4) { this.rewardLabel.color = new Color(168, 102, 255); }
                        if (this.reward.rarity == 5) { this.rewardLabel.color = new Color(255, 165, 0); }
                        DataManager.getInstance().addCharacter(this.reward.name, this.reward.rarity);
                    }
                    
                }
            })
            .to(0.3, { scale: Vec3.ONE }, { easing: 'sineOut' })
            .start();
    }

    
    getRandomReward(): { name: string; sprite: SpriteFrame | null; rarity: number } {
        const rewards = [
            { name: "随机三星角色", weight: 30, rarity: 3, pool: this.star3Characters },
            { name: "随机四星角色", weight: 10, rarity: 4, pool: this.star4Characters },
            { name: "随机五星角色", weight: 2, rarity: 5, pool: this.star5Characters },
            { name: "随机物品", weight: 58, rarity: 0, pool: this.otherStuff },
        ];

        const total = rewards.reduce((sum, r) => sum + r.weight, 0);
        const random = Math.random() * total;

        let current = 0;
        for (const r of rewards) {
            current += r.weight;
            if (random < current) {
                const item = r.pool[Math.floor(Math.random() * r.pool.length)];
                return {
                    name: item.name,
                    sprite: item.sprite || null,
                    rarity: r.rarity
                    
                };
            }
          
        }
       
        
    }


      
}
