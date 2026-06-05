import { _decorator, Component, Button, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('SettingsHandler')
export class SettingsHandler extends Component {
    @property(Button)
    settingsButton: Button = null!; // 设置按钮

    @property(Node)
    settingsPanel: Node = null!; // 设置面板

    start() {
      
        // 给设置按钮添加点击事件监听
        this.settingsButton.node.on('click', this.onSettingsButtonClick, this);
    }

    // 设置按钮点击事件处理
    onSettingsButtonClick() {
       
        this.settingsPanel.active = true;
        //this.settingsPanel.setSiblingIndex(this.settingsPanel.parent!.children.length - 1);
    }
}
