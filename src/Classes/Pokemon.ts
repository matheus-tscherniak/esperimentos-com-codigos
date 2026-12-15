import { Especie } from "./Especie";

export class Pokemon extends Especie {

    constructor (HP:number, ataque:number, defesa:number, ataqueESP:number, defesaESP:number, velocidade:number, especie:string, nome:string) {
        super(HP, ataque, defesa, ataqueESP, defesaESP, velocidade, especie, nome)
    }

    
}