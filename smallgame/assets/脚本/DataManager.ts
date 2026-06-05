import { SpriteFrame, sys } from "cc";
import { CharacterTemplates } from './角色模版表';
import { CharacterInfo } from "./CharacterInfo";

export class OwnedCharacter {
    name: string;
    rarity: number;
    count: number; // 等级
    hp: number;
    attack: number;
    mana: number;
    defense: number;
    skills: string[];
    sprite: SpriteFrame | null = null;


    constructor(data: Partial<OwnedCharacter>) {
    this.name = data.name ?? '';
    this.rarity = data.rarity ?? 3;
    this.count = data.count ?? 1;
    this.hp = data.hp ?? 100;
    this.attack = data.attack ?? 20;
    this.mana = data.mana ?? 30;
    this.defense = data.defense ?? 10;
    this.skills = data.skills ?? [];
}
    toJSON(): any {
        return {
            name: this.name,
            rarity: this.rarity,
            count: this.count,
            hp: this.hp,
            attack: this.attack,
            mana: this.mana,
            defense: this.defense,
            skills: this.skills,
        };
    }
}
export class DataManager {
    private static instance: DataManager;
    private gold: number = 0;
    private diamonds: number = 0;
    private exp: number = 50;  // 经验值
    private level: number = 1; // 等级
    private ljxh: number = 0;
    private ownedCharacters: OwnedCharacter[] = [];
    public selectedCharacter: CharacterInfo | null = null;
    public selectedSprite: SpriteFrame | null = null;
    private constructor() {
        this.loadData();
    }
    private bagItems: Record<string, number> = {};
    // 获取单例实例
    public static getInstance(): DataManager {
        if (!this.instance) {
            this.instance = new DataManager();
        }
        return this.instance;
    }

    // 读取本地存储数据
    private loadData(): void {
        const dataStr = sys.localStorage.getItem("gameData1");
        if (dataStr) {
            const data = JSON.parse(dataStr);
            this.gold = data.gold;
            this.diamonds = data.diamonds;
            this.exp = data.exp ?? 50;  // 兼容旧数据
            this.level = data.level ?? 1;
           
        } else {
            // 默认数据
            this.gold = 1000;
            this.diamonds = 100;
            this.exp = 50;
            this.level = 1;
           

            this.saveData();
        }
        const ljxhStr = localStorage.getItem('ljxh');
        if (ljxhStr) this.ljxh = parseInt(ljxhStr);
        const dataStr1 = sys.localStorage.getItem("gameData_ch");
        if (dataStr1) {
            try {
                const parsed = JSON.parse(dataStr1);
                if (Array.isArray(parsed.ownedCharacters)) {
                    this.ownedCharacters = parsed.ownedCharacters.map((c: any) => new OwnedCharacter(c));
                } else {
                    this.ownedCharacters = [];
                }
            } catch (e) {
                console.warn("角色数据解析失败", e);
                this.ownedCharacters = [];
            }
        }
    }

    // 保存数据到本地
    public saveData(): void {
        const data = { gold: this.gold, diamonds: this.diamonds, exp: this.exp, level: this.level, ownedCharacters: this.ownedCharacters  };
        sys.localStorage.setItem("gameData1", JSON.stringify(data));
        sys.localStorage.setItem('ljxh', this.ljxh.toString());
    }

   

    public saveData_ch(): void {
        const data = {
            ownedCharacters: this.ownedCharacters.map(c => c.toJSON())
        };
        sys.localStorage.setItem("gameData_ch", JSON.stringify(data));
    }

    // 获取金币
    public getGold(): number {
        return this.gold;
    }

    public getOwnedCharacters(): OwnedCharacter[] {
        return this.ownedCharacters;
    }

    // 获取钻石
    public getDiamonds(): number {
        return this.diamonds;
    }

    // 获取经验
    public getExp(): number {
        return this.exp;
    }

    // 获取等级
    public getLevel(): number {
        return this.level;
    }

    // 增加金币
    public addGold(amount: number): void {
        this.gold += amount;
        this.saveData();
    }
    public setGold(amount: number): void {
        this.gold = amount;
        this.saveData();
    }

    public setDiamonds(amount: number): void {
        this.diamonds = amount;
        this.saveData();
    }

    public setLevel(amount: number): void {
        this.level = amount;
        this.saveData();


    }
    // 增加钻石
    public addDiamonds(amount: number): void {
        this.diamonds += amount;
        this.saveData();


    }

    getClaimedLevelRewards(): number[] {
        const data = localStorage.getItem('claimedLevelRewards');
        return data ? JSON.parse(data) : [];
    }

    setClaimedLevelRewards(rewards: number[]): void {
        localStorage.setItem('claimedLevelRewards', JSON.stringify(rewards));
    }

    public getljxh(): number {
        
        return this.ljxh;
    }

    public deGold(amount: number): boolean {
        if (this.gold >= amount) {
            this.gold -= amount;
           
            this.saveData();
            return true;
        }
        return false;
    }
   

    public deDiamonds(amount: number): boolean {
        if (this.diamonds >= amount) {
            this.diamonds -= amount;
            this.ljxh += amount;
            
            this.saveData();
            return true;
        }
        return false;
    }

    public addExp(amount: number): void {
        this.exp += amount;


        while (this.exp >= 100) {
            this.exp -= 100;
            this.levelUp();
        }

        this.saveData();
    }


    private levelUp(): void {
        this.level += 1;
        console.log(`升级了！当前等级: ${this.level}`);
    }

    public addCharacter(name: string, rarity: number): void {
        const existing = this.ownedCharacters.find(c => c.name === name && c.rarity === rarity);
        if (existing) {
            existing.count += 1;
        } else {
            const template = CharacterTemplates[name];
            if (template) {
                this.ownedCharacters.push(new OwnedCharacter({
                    name,
                    rarity,
                    count: 1,
                    hp: template.hp,
                    attack: template.attack,
                    mana: template.mana,
                    defense: template.defense,
                    skills: template.skills
                }));
            } else {
                // fallback: 使用默认属性
                this.ownedCharacters.push(new OwnedCharacter({
                    name,
                    rarity,
                    count: 1
                }));
            }
        }

        this.saveData_ch();
    }

    addItem(itemName: string, count: number = 1): void {
        if (!this.bagItems[itemName]) {
            this.bagItems[itemName] = 0;
        }
        this.bagItems[itemName] += count;
        this.saveBagToStorage();  // 每次添加后保存
    }

    // 获取所有道具
    getAllItems(): Record<string, number> {
        return this.bagItems;
    }

    // 保存背包到本地
    saveBagToStorage(): void {
        try {
            const bagStr = JSON.stringify(this.bagItems);
            localStorage.setItem('bagData', bagStr);
        } catch (e) {
            console.error('保存背包失败:', e);
        }
    }

    // 加载背包
    loadBagFromStorage(): void {
        try {
            const bagStr = localStorage.getItem('bagData');
            if (bagStr) {
                this.bagItems = JSON.parse(bagStr);
            }
        } catch (e) {
            console.error('读取背包失败:', e);
            this.bagItems = {};
        }
    }

    private clearedStages: string[] = [];

    loadClearedStages(): void {
        const str = localStorage.getItem('clearedStages');
        if (str) {
            this.clearedStages = JSON.parse(str);
        } else {
            this.clearedStages = [];
        }
    }

    saveClearedStages(): void {
        localStorage.setItem('clearedStages', JSON.stringify(this.clearedStages));
    }

    addClearedStage(stageId: string): void {
        if (!this.clearedStages.includes(stageId)) {
            this.clearedStages.push(stageId);
            this.saveClearedStages();
        }
    }

    hasClearedStage(stageId: string): boolean {
        return this.clearedStages.includes(stageId);
    }

    getCollectedSpirits(): OwnedCharacter[] {
        return this.ownedCharacters;
    }

    levelUpSpirit(name: string): void {
        const target = this.ownedCharacters.find(c => c.name === name);
        if (target) {
            target.count += 1;
            console.log("升级成功");
            this.saveData_ch();
        } else {
            console.log("升级失败");
        }
    }

    deleteSpirit(name: string): void {
        const index = this.ownedCharacters.findIndex(c => c.name === name);
        if (index !== -1) {
            this.ownedCharacters.splice(index, 1);
            this.saveData_ch();
        }
    }

}
       