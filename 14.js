const prompt = require('prompt-sync')()
let numero = parseInt(prompt("Digite um número para calcular o fatorial:"));
let resultado = 1;

for (let i = numero; i > 1; i--) {
    resultado *= i;
}

console.log("O fatorial de " + numero + " é: " + resultado);