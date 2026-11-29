class Animal {
    nome: string;

    constructor(nome: string) {
        this.nome = nome;
    }

    falar(): void {
        console.log(`${this.nome} faz um som.`);
    }
}

class Cachorro extends Animal {
    constructor(nome: string) {
        super(nome);
    }

    falar(): void {
        console.log(`${this.nome} diz: Au!`);
    }
}

class Gato extends Animal {
    constructor(nome: string) {
        super(nome);
    }

    falar(): void {
        console.log(`${this.nome} diz: Miau!`);
    }
}

const animal = new Animal("Bicho");
const rex = new Cachorro("Rex");
const mia = new Gato("Mia");

animal.falar();
rex.falar();
mia.falar();