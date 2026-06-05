import { _decorator, SpriteFrame, CCInteger, CCString } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('CharacterInfo')
export class CharacterInfo {

    @property
    name: string = '';

    @property
    rarity: number ;

    @property({ type: SpriteFrame })
    sprite: SpriteFrame | null = null;

    @property({ type: CCInteger })
    hp: number ;

    @property({ type: CCInteger })
    attack: number ;

    @property({ type: CCInteger })
    mana: number ;

    @property({ type: CCInteger })
    defense: number ;

    @property({ type: [CCString] })
    skills: string[] = [];  // 技能名或描述
}
