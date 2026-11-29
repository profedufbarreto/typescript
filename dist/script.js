"use strict";
class Pagamento {
    valor;
    constructor(valor) {
        this.valor = valor;
    }
    recibo() {
        console.log(`Recibo de R$${this.valor.toFixed(2)}`);
    }
}
class Cartao extends Pagamento {
    processar() {
        const taxa = this.valor * 0.03;
        console.log(`Cartão: cobrando R$${(this.valor + taxa).toFixed(2)} (com taxa de 3%)`);
    }
}
class Pix extends Pagamento {
    processar() {
        console.log(`Pix: transferindo R$ ${this.valor.toFixed(2)} sem taxa.`);
    }
}
const pagamentos = [
    new Cartao(100),
    new Pix(100),
];
for (const p of pagamentos) {
    p.processar();
    p.recibo();
}
//# sourceMappingURL=script.js.map