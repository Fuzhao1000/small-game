import { OwnedCharacter } from './DataManager';

export const CharacterTemplates: { [key: string]: Partial<OwnedCharacter> } = {
    "初始女法师": {
        hp: 120,
        attack: 35,
        mana: 3,
        defense: 20,
        skills: ["奥术飞弹\n发射三个40%攻击力的飞弹\n法力消耗：2", "法力横流\n法力上限+1\n法力消耗：1"],
        rarity: 3
    },
    "初始男法师": {
        hp: 120,
        attack: 35,
        mana: 3,
        defense: 20,
        skills: ["奥术飞弹\n发射三个40%攻击力的飞弹\n法力消耗：2", "法力横流：法力上限+1\n法力消耗：1"],
        rarity: 3
    },
    "魔法猫猫": {
        hp: 100,
        attack: 40,
        mana: 4,
        defense: 25,
        skills: ["猫猫魔法阵\n攻击+15，生命+15%\n法力消耗：4", "魔法毛球\n造成50%攻击力的伤害\n法力消耗：2"],
        rarity: 3
    },
    "药剂师": {
        hp: 120,
        attack: 30,
        mana: 3,
        defense: 15,
        skills: ["治愈药剂\n获得持续3回合的15%生命恢复效果，每回合结束50%获得+1法力上限\n法力消耗：3", "剧毒药剂\n造成50%攻击力的伤害，施加1层中毒\n法力消耗：2"],
        rarity: 3
    },
    "游侠": {
        hp: 100,
        attack: 40,
        mana: 2,
        defense: 10,
        skills: ["幸运加成\n你的下个幸运一击100%造成150%攻击力的伤害\n法力消耗：1", "幸运一击\n50%造成50%攻击力的伤害，50%造成150%攻击力的伤害\n法力消耗：1"],
        rarity: 3
    },
    "勇者": {
        hp: 120,
        attack: 35,
        mana: 3,
        defense: 30,
        skills: ["盾牌猛击\n+10防御，造成(40%攻击力+50%防御)的伤害\n法力消耗：3", "勇者修行\n防御+10，攻击+10，法力上限+1\n法力消耗：2"],
        rarity: 3
    },
    "巨熊": {
        hp: 90,
        attack: 50,
        mana: 3,
        defense: 25,
        skills: ["飞扑\n造成命中率为20%的140%攻击力的伤害\n法力消耗：1", "体型强化\n飞扑的命中率提高20%，生命+10\n法力消耗：3"],
        rarity: 3
    },
    "雷电鼠王": {
        hp: 150,
        attack: 60,
        mana: 3,
        defense: 40,
        skills: ["雷击\n召唤5个命中率为70%雷电，每个造成30%攻击力的伤害\n法力消耗：2", "鼠伴\n召唤一只可以为你抵挡伤害的小白鼠，拥有30生命值，场上仅能存在一只小白鼠\n法力消耗：1"],
        rarity: 4
    },
    "猴王": {
        hp: 160,
        attack: 60,
        mana: 3,
        defense: 35,
        skills: ["大香蕉\n恢复20%生命值\n法力消耗：2", "烂香蕉\n投掷一个造成30%攻击力的香蕉，使敌方攻击力-3\n法力消耗：1"],
        rarity: 4
    },
    "坠落之鲸": {
        hp: 250,
        attack: 30,
        mana: 4,
        defense: 50,
        skills: ["压制与退缩\n如果自身生命值大于敌方生命值，造成100%攻击力的伤害，反之触发鲸落\n法力消耗：2","鲸落\n立即死亡，造成剩余生命值200%的伤害\n被动",],
        rarity: 4

    },
    "机械巨齿鲨": {
        hp: 180,
        attack: 50,
        mana: 2,
        defense: 40,
        skills: ["疯狂撕咬\n造成10次8%攻击力的伤害，每次有25%施加一层伤口,并有30%概率-2攻击\n法力消耗：1", "斩杀\n消耗所有伤口造成（伤口数*伤口数*攻击力*3%）的伤害\n法力消耗：2"],
        rarity: 4
    },
    "地狱三头犬": {
        hp: 160,
        attack: 65,
        mana: 3,
        defense: 40,
        skills: ["会是哪个呢\n各33%（造成40%攻击力的伤害，+50攻击，-20生命值）\n法力消耗：1", "冥界护体：受到的所有伤害-20%，上限80%\n法力消耗：2"],
        rarity: 4
    },
    "九尾狐": {
        hp: 15,
        attack: 70,
        mana: 8,
        defense: 0,
        skills: ["狐火\n发射（10-法力上限）个狐火，每个造成20%攻击力的伤害，每次使用法力消耗+1\n法力消耗：1", "九尾\n死亡时消耗1点法力上限复活，当法力上限归零时死亡\n被动"],
        rarity: 4
    },
    "赫拉": {
        hp: 200,
        attack: 100,
        mana: 2,
        defense: 40,
        skills: ["圣盾\n受到的下一次伤害-70%\n法力消耗：2", "束缚\n上回合，若敌方没有造成伤害，则对其造成150%攻击力的伤害，否则对其造成100%攻击力的伤害\n法力消耗：2"],
        rarity: 5
    },
    "火焰神灵": {
        hp: 210,
        attack: 120,
        mana: 4,
        defense: 20,
        skills: ["\n法力消耗：4", "\n法力消耗：2"],
        rarity: 5
    },
    "阿波罗": {
        hp: 100,
        attack: 40,
        mana: 4,
        defense: 20,
        skills: ["\n法力消耗：4", "\n法力消耗：2"],
        rarity: 3
    },
    "雅典娜": {
        hp: 100,
        attack: 40,
        mana: 4,
        defense: 20,
        skills: ["\n法力消耗：4", "\n法力消耗：2"],
        rarity: 3
    },
    "波塞冬": {
        hp: 100,
        attack: 40,
        mana: 4,
        defense: 20,
        skills: ["\n法力消耗：4", "\n法力消耗：2"],
        rarity: 5
    },
    "宙斯": {
        hp: 100,
        attack: 40,
        mana: 4,
        defense: 20,
        skills: ["\n法力消耗：4", "\n法力消耗：2"],
        rarity: 5
    },
    "哈迪斯": {
        hp: 100,
        attack: 40,
        mana: 4,
        defense: 20,
        skills: ["\n法力消耗：4", "\n法力消耗：2"],
        rarity: 5
    }
};


