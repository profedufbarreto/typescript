"use strict";
class Aparelho {
    ligar() {
        console.log("Aparelho ligado!");
    }
}
class TV extends Aparelho {
    ligar() {
        console.log("Tv: tela acesa");
    }
}
class Ar extends Aparelho {
    ligar() {
        console.log("Ar: compressor ligado");
    }
}
const controle = [new TV(), new Ar(), new Aparelho()];
for (const aparelho of controle) {
    aparelho.ligar();
}
//# sourceMappingURL=script.js.map