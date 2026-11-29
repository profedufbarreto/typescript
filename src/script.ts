class Aparelho{
    ligar(): void{
        console.log("Aparelho ligado!");
    }
}

class TV extends Aparelho{
    ligar(): void{
        console.log("Tv: tela acesa");
    }
}

class Ar extends Aparelho{
    ligar(): void{
        console.log("Ar: compressor ligado");
    }
}

const controle: Aparelho[] = [new TV(), new Ar(), new Aparelho()];

for(const aparelho of controle){
    aparelho.ligar();
}