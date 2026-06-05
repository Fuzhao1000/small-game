import { _decorator, Component, Sprite, Label, Button, Color } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('SignInItem')
export class SignInItem extends Component {
    @property(Sprite)
    icon: Sprite = null!;

    @property(Label)
    nameLabel: Label = null!;

    @property(Button)
    claimButton: Button = null!;

    grayColor = new Color(128, 128, 128);
    originalName = "";  // 🟢 用于记录最初的名字
  
    claimCallback: ((index: number) => void) | null = null;
    @property
    index: number = 0;

    onLoad() {
        
          
        this.originalName = this.nameLabel.string;
        this.claimButton.node.on(Button.EventType.CLICK, () => {
            if (this.claimCallback) {
                this.claimCallback(this.index);
            }
        }, this);
    
        
    }

    setToClaimed() {
        
        this.icon.color = this.grayColor;
        this.nameLabel.string = '已领取';
        this.claimButton.interactable = false;
    }

    setToAvailable() {
        this.icon.color = Color.WHITE;
        this.claimButton.interactable = true;
        if (this.originalName != "") {
            this.nameLabel.string = this.originalName;
        }           
    }

    setToLocked() {
        this.icon.color = this.grayColor;
        this.claimButton.interactable = false;
        if (this.originalName != "") {
            this.nameLabel.string = this.originalName;
        }
    }
}
