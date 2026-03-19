function adicionar(valor){
    document.getElementById("resultado").value += valor;
}
 
function limpar(){
    document.getElementById("resultado").value = "";
}
 
function apagar(){
    let valor = document.getElementById("resultado").value;
    document.getElementById("resultado").value = valor.slice(0, -1);
}
 
function soma(a, b){
    return a + b;
}
 
function subtracao(a, b){
    return a - b;
}
 
function multiplicacao(a, b){
    return a * b;
}
 
function divisao(a, b){
    return a / b;
}
 
function calcularCallback(a, b, operacao){
    return operacao(a, b);
}
 
function calcular(){
    let valor = document.getElementById("resultado").value;
 
    if(valor){
        let numeros = valor.split(/[\+\-\*\/]/);
        let operador = valor.match(/[\+\-\*\/]/);
 
        let a = parseFloat(numeros[0]);
        let b = parseFloat(numeros[1]);
 
        let resultado;
 
        switch(operador[0]){
            case "+":
                resultado = calcularCallback(a, b, soma);
                break;
            case "-":
                resultado = calcularCallback(a, b, subtracao);
                break;
            case "*":
                resultado = calcularCallback(a, b, multiplicacao);
                break;
            case "/":
                resultado = calcularCallback(a, b, divisao);
                break;
        }
 
        document.getElementById("resultado").value = resultado;
    }
}