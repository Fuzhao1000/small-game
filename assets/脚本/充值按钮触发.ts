import { _decorator, Component, Button, Node, director } from 'cc';
import { RechargePanelController } from './RechargePanelController';

const { ccclass, property } = _decorator;

@ccclass('MainUIController')
export class MainUIController extends Component {
   
    @property(RechargePanelController)
    rechargePanelController: RechargePanelController | null = null;

    @property(Button)
    button_6: Button | null = null;

    @property(Button)
    button_30: Button | null = null;

    @property(Button)
    button_68: Button | null = null;

    @property(Button)
    button_128: Button | null = null;

    @property(Button)
    button_328: Button | null = null;

    @property(Button)
    button_648: Button | null = null;

    @property(Node)
    zhifu: Node | null = null;

    start() {
        if (this.button_6) this.button_6.node.on('click', () => this.showRechargePanel(6), this);
        if (this.button_30) this.button_30.node.on('click', () => this.showRechargePanel(30), this);
        if (this.button_68) this.button_68.node.on('click', () => this.showRechargePanel(68), this);
        if (this.button_128) this.button_128.node.on('click', () => this.showRechargePanel(128), this);
        if (this.button_328) this.button_328.node.on('click', () => this.showRechargePanel(328), this);
        if (this.button_648) this.button_648.node.on('click', () => this.showRechargePanel(648), this);
    }

    showRechargePanel(price: number) {
        this.zhifu.active = true;

        // 挂到 Canvas 最上层
        const canvas = find('Canvas');
        if (canvas && this.zhifu.parent !== canvas) {
            this.zhifu.setParent(canvas);
            this.zhifu.setSiblingIndex(canvas.children.length - 1);
        }

        this.rechargePanelController.show(price);
    }
}