class Conta{
    private titular: string;
    private saldo: number;

    constructor(titular: string, saldo: number = 0){
        this.titular = titular;
        this.saldo = saldo;
    }

    getSaldo(): number{
        return this.saldo;
    }

    depositar(valor: number): void{
        if(valor > 0){
            this.saldo += valor;
        }else{
            console.log("Valor inválido!");
        }
    }

    sacar(valor: number): void{
        if(valor > this.saldo){
            console.log("Saldo insuficiente!");
        }else{
            this.saldo -= valor;
        }
    }

    exibir(): void{
        console.log(`${this.titular} | Saldo: R$ ${this.saldo.toFixed(2)}`);
    }
}

const conta = new Conta("Eduardo", 1000);
conta.depositar(500);
conta.sacar(200);
conta.sacar(5000);
conta.exibir();