class Personagem {
    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.vida = 100;
    }

    receberDano(valor) {
        this.vida -= valor;

        if (this.vida < 0) {
            this.vida = 0;
        }

        console.log(`${this.nome} recebeu ${valor} de dano. Vida restante: ${this.vida}`);
    }

}

