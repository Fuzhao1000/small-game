import { _decorator, Component, Label, Button, EditBox,sys } from 'cc';
import { DataManager } from "./DataManager";

const { ccclass, property } = _decorator;

@ccclass('RechargePanelController')
export class RechargePanelController extends Component {
    @property(Label)
    rechargeAmountLabel: Label | null = null;

    @property(Label)
    warning: Label | null = null;

    @property(Button)
    payButton: Button | null = null;

    @property(EditBox)
    passwordEditBox: EditBox | null = null;

    @property(Label)
    diamondLabel: Label = null!;

    private _currentPrice: number = 0;
    private readonly _correctPassword = '123456'; 
    static instance: any;
    start() {
        if (this.payButton) {
            this.payButton.node.on('click', this.onPayButtonClicked, this);
        }
        this.resetPasswordInput();
    }
    public static getInstance(): RechargePanelController {
        if (!this.instance) {
            this.instance = new RechargePanelController();
        }
        return this.instance;
    }
    resetPasswordInput() {
        if (this.passwordEditBox) {
            this.passwordEditBox.string = '';
            this.passwordEditBox.placeholder = '请输入支付密码';
        }
    }

    
    show(price: number) {
        this._currentPrice = price;
        if (this.rechargeAmountLabel) {
            this.rechargeAmountLabel.string = `充值金额：${price} 元`;
        }
        this.resetPasswordInput();
        this.warning.string = '';
    }

    
    onPayButtonClicked() {
        if (!this.passwordEditBox || this.passwordEditBox.string !== this._correctPassword) {
            
            if (this.passwordEditBox) {
              
                this.warning.string = '密码错误';
            }

        }

        else {
            this.warning.string = `支付成功!`;

            const dataManager = DataManager.getInstance();
            dataManager.addDiamonds(this.getDiamondsForPrice(this._currentPrice));
            this.diamondLabel.string = `钻石: ${dataManager.getDiamonds()}`;
        }
    
    }

    
    getDiamondsForPrice(price: number): number {
        switch (price) {
            case 6:
                return 6; 
            case 30:
                return 32;
            case 68:
                return 76;
            case 128:
                return 151;
            case 328:
                return 410;
            case 648:
                return 864;
            default:
                return 0;
        }
    }
}