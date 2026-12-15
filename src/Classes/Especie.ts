export class Especie {
    protected HP:number
    protected ataque:number
    protected defesa:number
    protected ataqueESP:number
    protected defesaESP:number
    protected velocidade:number
    protected especie:string
    protected nome:string

    constructor (HP:number, ataque:number, defesa:number, ataqueESP:number, defesaESP:number, velocidade:number, especie:string, nome:string) {
        this.HP = HP
        this.ataque = ataque
        this.defesa =defesa
        this.ataqueESP = ataqueESP
        this.defesaESP = defesaESP
        this.velocidade = velocidade
        this.especie = especie
        this.nome = nome
    }
}