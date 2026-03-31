let visor = document.getElementById('visor');

function adicionar(valor) {
    if (visor.value === "0" || visor.value === "Erro") {
        visor.value = valor;
    } else {
        visor.value += valor;
    }
}

function limpar() {
    visor.value = '0';
}

function calcular() {
    try {
        let conta = visor.value.replace('×', '*').replace('÷', '/').replace('−', '-');
        visor.value = eval(conta);
    } catch (e) {
        visor.value = "Erro";
    }
}