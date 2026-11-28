"use strict";
class Conta {
    titular;
    saldo;
    constructor(titular, saldo = 0) {
        this.titular = titular;
        this.saldo = saldo;
    }
    getSaldo() {
        return this.saldo;
    }
    depositar(valor) {
        if (valor > 0) {
            this.saldo += valor;
        }
        else {
            console.log("Valor inválido!");
        }
    }
    sacar(valor) {
        if (valor > this.saldo) {
            console.log("Saldo insuficiente!");
        }
        else {
            this.saldo -= valor;
        }
    }
    exibir() {
        console.log(`${this.titular} | Saldo: R$ ${this.saldo.toFixed(2)}`);
    }
}
const conta = new Conta("Eduardo", 1000);
conta.depositar(500);
conta.sacar(200);
conta.sacar(5000);
conta.exibir();
//# sourceMappingURL=script.js.map