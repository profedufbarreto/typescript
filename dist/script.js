"use strict";
class Animal {
    nome;
    constructor(nome) {
        this.nome = nome;
    }
    falar() {
        console.log(`${this.nome} faz um som.`);
    }
}
class Cachorro extends Animal {
    constructor(nome) {
        super(nome);
    }
    falar() {
        console.log(`${this.nome} diz: Au!`);
    }
}
class Gato extends Animal {
    constructor(nome) {
        super(nome);
    }
    falar() {
        console.log(`${this.nome} fiz: Miau!`);
    }
}
const animal = new Animal("Bicho");
const rex = new Cachorro("Rex");
const mia = new Gato("Mia");
animal.falar();
rex.falar();
mia.falar();
//# sourceMappingURL=script.js.map