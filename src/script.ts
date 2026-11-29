class Veiculo {
    marca: string;
    ano: number;

    constructor(marca: string, ano: number) {
        this.marca = marca;
        this.ano = ano;
    }

    descricao(): void {
        console.log(`${this.marca} (${this.ano})`);
    }
}

class Carro extends Veiculo {
    portas: number;

    constructor(marca: string, ano: number, portas: number) {
        super(marca, ano);
        this.portas = portas;
    }

    descricao(): void {
        super.descricao();
        console.log(`Portas: ${this.portas}`);
    }
}

class Moto extends Veiculo {
    constructor(marca: string, ano: number) {
        super(marca, ano);
    }

    descricao(): void {
        super.descricao();
        console.log("Tipo: Moto");
    }
}

const apresentacao: Veiculo[] = [
    new Carro("Fiat", 2020, 4), 
    new Moto("Honda", 2022), 
    new Veiculo("VW", 2018)
];

for(const veiculo of apresentacao){
    veiculo.descricao();
}