// NodeClick.ts

import { _decorator, Component, Node, director } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('NodeClick')
export default class NodeClick extends Component {

    @property(Node)  // 在编辑器中暴露一个 Node 属性
    targetNode: Node = null;  // 这个属性会出现在编辑器中

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        if (this.targetNode) {
            // 给指定的 targetNode 添加点击事件
            this.targetNode.on('click', this.onNodeClick, this);
        }
    }

    onNodeClick() {
        // 打印日志，确认节点点击事件触发
        console.log("目标节点被点击，跳转到下一个场景");

        // 使用 director.loadScene 加载下一个场景
        director.loadScene("login");  // 替换为你要跳转的场景名
    }
}
