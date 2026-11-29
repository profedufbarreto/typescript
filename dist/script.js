"use strict";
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
        super.descricao();
        console.log(`Portas: ${this.portas}`);
    }
}
class Moto extends Veiculo {
    constructor(marca, ano) {
        super(marca, ano);
    }
    descricao() {
        super.descricao();
        console.log("Tipo: Moto");
    }
}
const apresentacao = [
    new Carro("Fiat", 2020, 4),
    new Moto("Honda", 2022),
    new Veiculo("VW", 2018)
];
for (const veiculo of apresentacao) {
    veiculo.descricao();
}
//# sourceMappingURL=script.js.map