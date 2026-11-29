"use strict";
<<<<<<< HEAD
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
=======
class Veiculo {
    marca;
    ano;
    constructor(marca, ano) {
        this.marca = marca;
        this.ano = ano;
    }
    descricao() {
        console.log(`${this.marca} (${this.ano})`);
    }
}
class Carro extends Veiculo {
    portas;
    constructor(marca, ano, portas) {
        super(marca, ano);
        this.portas = portas;
    }
    descricao() {
        console.log(`${this.marca} (${this.ano}) e possui ${this.portas} portas.`);
    }
}
class Moto extends Veiculo {
    constructor(marca, ano) {
        super(marca, ano);
    }
    descricao() {
        console.log(`${this.marca} é uma moto. Ano: ${this.ano}`);
    }
}
class Onibus extends Veiculo {
    cilindradas;
    constructor(marca, ano, cilindradas) {
        super(marca, ano);
        this.cilindradas = cilindradas;
    }
    descricao() {
        console.log(`Ônibus da marca: ${this.marca} | De: ${this.ano} | Com: ${this.cilindradas}cc.`);
    }
}
const carro = new Carro("Fiat", 2020, 4);
const moto = new Moto("Honda", 2022);
const onibus = new Onibus("Marcopolo", 2024, 4000);
carro.descricao();
moto.descricao();
onibus.descricao();
>>>>>>> 4b75ac1 (herança)
//# sourceMappingURL=script.js.map