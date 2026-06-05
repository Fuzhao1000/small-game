import { _decorator, Component, Label, Node, EditBox, Button,sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('PlayerProfile')
export class PlayerProfile extends Component {
    @property({ type: Label, tooltip: '主页显示姓名的 Label' })
    mainPageNameLabel: Label | null = null;

    @property({ type: Node, tooltip: '人物编辑面板' })
    editPanel: Node | null = null;

    @property({ type: EditBox, tooltip: '编辑界面的 EditBox' })
    nameEditBox: EditBox | null = null;

    @property({ type: Button, tooltip: '确认按钮' })
    confirmNameButton: Button | null = null;

    private _currentName: string = '默认姓名';

    onLoad() {
        this.loadName();
        this.updateMainPageName();

        this.confirmNameButton?.node.on('click', this.onConfirmNameButtonClicked, this);

        if (this.editPanel) {
            this.editPanel.active = false;
        }
    }

    openEditPanel() {
        if (this.editPanel) {
            this.editPanel.active = true;
            this.nameEditBox!.string = this._currentName;
        }
    }

    onConfirmNameButtonClicked() {
        const newName = this.nameEditBox!.string;
        this._currentName = newName;
        this.saveName();
        this.updateMainPageName();
        this.nameEditBox!.string = '修改成功！'
        
    }

    updateMainPageName() {
        if (this.mainPageNameLabel) {
            this.mainPageNameLabel.string = this._currentName;
        }
    }

    saveName() {
        const data = { name: this._currentName };
        sys.localStorage.setItem('playerName1', JSON.stringify(data));
    }

    loadName() {

        const dataStr = sys.localStorage.getItem('playerName1');
        
        if (dataStr) {
            const data = JSON.parse(dataStr);
            this._currentName = data.name ?? '默认姓名';
        }

    }
}