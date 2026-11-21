const numero1 = document.getElementById("numero1") as HTMLInputElement;
const numero2 = document.getElementById("numero2") as HTMLInputElement;

const botao = document.getElementById("btnSomar") as HTMLButtonElement;
const resultado = document.getElementById("resultado") as HTMLHeadingElement;

const somar = (): void => {

    const valor1: number = Number(numero1.value);
    const valor2: number = Number(numero2.value);

    const soma: number = valor1 + valor2;

    resultado.textContent = `Resultado: ${soma}.`;
};

botao.addEventListener("click", somar);