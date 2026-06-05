import {
    _decorator, Component, Node, sys,
    instantiate, resources, Prefab
} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LevelSelect')
export class LevelSelect extends Component {

    @property(Node)
    mapNode: Node = null;

    @property(Node)
    settingsPanel: Node = null!; // 设置面板

    @property([Prefab])
    levelPrefabs: Prefab[] = [];

    public static instance: LevelSelect = null;

    private readonly STORAGE_KEY: string = 'levelIndex';

    onLoad() {
        LevelSelect.instance = this;
        
        let i = parseInt(sys.localStorage.getItem(this.STORAGE_KEY) || '1');
        console.log(i);
        if (i >= 2) {
            this.loadLevel(i);
        }
        this.settingsPanel.active = false;
    }

    loadLevel(i: number) {
        const prefabName = `1-${i}`;
        const nodeName = `1-${i}`;
       
        sys.localStorage.setItem(this.STORAGE_KEY, i.toString());
        
        const prefab = this.levelPrefabs[i-2];
        if (!prefab) {
            console.error(`预制体未绑定: 1-${i}`);
            return;
        }

            const levelNode = instantiate(prefab);
            levelNode.name = nodeName;
            levelNode.setPosition(35, -162);
            this.mapNode.addChild(levelNode);
            //levelNode.setSiblingIndex(0);
        
    }

    // 可选：提供方法给其他脚本获取当前 i
    public getLevelIndex(): number {
        return parseInt(sys.localStorage.getItem(this.STORAGE_KEY) || '1');
    }

    // 可选：提供方法给其他脚本设置 i
    public setLevelIndex(value: number): void {
        
        sys.localStorage.setItem(this.STORAGE_KEY, value.toString());
    }
}