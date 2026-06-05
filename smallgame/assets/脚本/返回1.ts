import { _decorator, Component, Button, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('SceneSwitcher')
export class SceneSwitcher extends Component {
    @property(Button)
    button: Button = null!;

    start() {
        
        this.button.node.on('click', this.onButtonClick, this);
    }

    onButtonClick() {
     
        director.loadScene('main'); 
    }
}
