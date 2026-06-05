// SignInData.ts
export interface SignInItemStatus {
    received: boolean;
    unlockTime: number; // 时间戳
}

export class SignInManager {
    static KEY = "SignInStatus";
    static instance: SignInManager;

    static getInstance(): SignInManager {
        if (!this.instance) this.instance = new SignInManager();
        return this.instance;
    }

    private statusList: SignInItemStatus[] = [];

    constructor() {
        this.loadStatus();
    }

    private loadStatus() {
        const json = localStorage.getItem(SignInManager.KEY);
        if (json) {
            this.statusList = JSON.parse(json);
        } else {
            this.statusList = Array(9).fill(0).map((_, i) => ({
                received: false,
                unlockTime: i === 0 ? 0 : Infinity
            }));
            this.save();
        }
    }

    public getStatus(index: number): SignInItemStatus {
        return this.statusList[index];
    }

    public receive(index: number) {
        if (this.statusList[index].received) return;

        this.statusList[index].received = true;
        if (index + 1 < this.statusList.length) {
            this.statusList[index + 1].unlockTime = Date.now() + 24 * 60 * 60 * 1000;
        }
        this.save();
    }

    private save() {
        localStorage.setItem(SignInManager.KEY, JSON.stringify(this.statusList));
    }

    public resetAll() {
        localStorage.removeItem(SignInManager.KEY);
        this.loadStatus();
    }
}
