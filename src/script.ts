class Pessoa {
    nome: string;
    idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar(): void {
        console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
}

const p1 = new Pessoa("Eduardo", 39);
const p2 = new Pessoa("Nicole", 43);

p1.apresentar();
p2.apresentar();