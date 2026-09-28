"use strict";
class Pessoa {
    nome;
    idade;
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    apresentar() {
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
}
const p1 = new Pessoa("Eduardo", 39);
const p2 = new Pessoa("Nicole", 43);
p1.apresentar();
p2.apresentar();
//# sourceMappingURL=script.js.map