import { sys } from "cc";

export class NameManager {
    private static instance: NameManager;
    private name: string = "Player";  // 默认名字

    private constructor() {
        this.loadData();
    }

    // 获取单例实例
    public static getInstance(): NameManager {
        if (!this.instance) {
            this.instance = new NameManager();
        }
        return this.instance;
    }

    // 读取本地存储数据
    private loadData(): void {
        const dataStr = sys.localStorage.getItem("gameName");
        if (dataStr) {
            const data = JSON.parse(dataStr);
            this.name = data.name ?? "Player";  // 如果没有名字，使用默认名字
        } else {
            // 默认名字
            this.name = "Player";
            this.saveData();  // 保存默认名字
        }
    }

    // 保存数据到本地
    public saveData(): void {
        const data = { name: this.name };
        sys.localStorage.setItem("gameName", JSON.stringify(data));
    }

    // 获取名字
    public getName(): string {
        return this.name;
    }

    // 修改名字
    public setName(newName: string): void {
        this.name = newName;
        this.saveData();  // 修改名字后保存
    }
}
