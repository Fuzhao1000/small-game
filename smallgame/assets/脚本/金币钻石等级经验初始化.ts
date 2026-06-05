import { _decorator, Component, Label, ProgressBar } from "cc";
import { DataManager } from "./DataManager";

const { ccclass, property } = _decorator;

@ccclass("MainScene")
export class MainScene extends Component {
    @property(Label)
    goldLabel: Label = null!; // 绑定金币 Label

    @property(Label)
    diamondLabel: Label = null!; // 绑定钻石 Label

    @property(ProgressBar)
    expProgressBar: ProgressBar = null!;

    @property(Label)
    levelLabel: Label = null!; // 绑定等级 Label

    @property(Label)
    ljxhLabel: Label = null!;
   
    onLoad() {
        this.updateUI();
    }

    // 更新 UI
    private updateUI(): void {
        const dataManager = DataManager.getInstance();
        this.goldLabel.string = `金币: ${dataManager.getGold()}`;
        this.diamondLabel.string = `钻石: ${dataManager.getDiamonds()}`;
        this.ljxhLabel.string = `累计消耗钻石: ${dataManager.getljxh()}`;
        const currentExp = dataManager.getExp();
        this.expProgressBar.progress = currentExp / 100;
        this.levelLabel.string = `等级: ${dataManager.getLevel()}`;
        
    }
}
