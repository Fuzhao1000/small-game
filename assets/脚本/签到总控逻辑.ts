import { _decorator, Component, Node, Button } from 'cc';
import { SignInItem } from './SignInItem';
const { ccclass, property } = _decorator;
import { DataManager } from './DataManager';

@ccclass('SignInManager')
export class SignInManager extends Component {
    @property([SignInItem])
    signInItems: SignInItem[] = [];

    @property(Button)
    resetButton: Button = null!;

    @property(Button)
    accelerateButton: Button = null!;

    @property
    currentSignInIndex: number = 0;

    claimedStatus: boolean[] = [];

   rewards = [
        { type: 'character', name: '魔法猫猫' },
        { type: 'gold', amount: 288 },
        { type: 'diamond', amount: 30 },
        { type: 'materials', items: ['苹果', '香蕉', '菠萝', '西瓜'] },
        { type: 'character', name: '地狱三头犬' },
        { type: 'gold', amount: 588 },
        { type: 'exp', amount: 500 },
        { type: 'diamond', amount: 60 },
        { type: 'character', name: '波塞冬' },
    ];

    onLoad() {
        this.resetButton.node.on(Button.EventType.CLICK, this.resetSignInProgress, this);
        this.accelerateButton.node.on(Button.EventType.CLICK, this.accelerateToNextDay, this);

        this.loadProgress();
        this.updateSignInStates();

        this.signInItems.forEach((item, i) => {
            item.index = i;
            item.claimCallback = (index: number) => {
                this.claimReward(index);
            };
        });
    }

    loadProgress() {
        const savedIndex = localStorage.getItem('signInIndex');
        this.currentSignInIndex = savedIndex ? parseInt(savedIndex) : 0;

        const savedStatus = localStorage.getItem('claimedStatus');
        this.claimedStatus = savedStatus
            ? JSON.parse(savedStatus)
            : new Array(this.signInItems.length).fill(false);
    }

    saveProgress() {
        localStorage.setItem('signInIndex', this.currentSignInIndex.toString());
        localStorage.setItem('claimedStatus', JSON.stringify(this.claimedStatus));
    }

    updateSignInStates() {
        for (let i = 0; i < this.signInItems.length; i++) {
            const item = this.signInItems[i];

            if (this.claimedStatus[i]) {
                item.setToClaimed();
                
            } else if (i === this.currentSignInIndex) {
                item.setToAvailable();
            } else if (i < this.currentSignInIndex) {
                //item.setToClaimed(); // 已跳过但未领取时，自动设为已领取（也可改为 setToAvailable）
            } else {
                item.setToLocked();
            }
        }
    }

    claimReward(index: number) {
        if (index === this.currentSignInIndex && !this.claimedStatus[index]) {
            console.log(index);
            switch (index) {
                case 0:
                    DataManager.getInstance().addCharacter('魔法猫猫', 3);
                    console.log("领取成功");
                    break;
                case 4:
                    DataManager.getInstance().addCharacter('地狱三头犬', 4);
                    break;
                case 8:
                    DataManager.getInstance().addCharacter('波塞冬', 5);
                    break;
                case 1:
                    DataManager.getInstance().addGold(288);
                    break;
                case 2:
                    DataManager.getInstance().addDiamonds(30);
                    break;
                case 3:
                    DataManager.getInstance().addItem('苹果', 1);
                    DataManager.getInstance().addItem('香蕉', 1);
                    DataManager.getInstance().addItem('菠萝', 1);
                    DataManager.getInstance().addItem('西瓜', 1);
                    break;
                case 5:
                    DataManager.getInstance().addGold(588);
                    break;
                case 6:
                    DataManager.getInstance().addExp(500);
                    break;
                case 7:
                    DataManager.getInstance().addDiamonds(60);
                    break;
            }


            this.claimedStatus[index] = true;
            this.currentSignInIndex++;
            this.saveProgress();
            //this.updateSignInStates();
        }
    }

    resetSignInProgress() {
        this.currentSignInIndex = 0;
        this.claimedStatus = new Array(this.signInItems.length).fill(false);
        this.saveProgress();
        this.updateSignInStates();
        console.log('签到进度已复原');
    }

    accelerateToNextDay() {
        if (this.currentSignInIndex < this.signInItems.length) {
            this.currentSignInIndex++;
            this.saveProgress();
            this.updateSignInStates();
            console.log('加速到下一天：index =', this.currentSignInIndex);
        }
    }
}
