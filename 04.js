const prompt = require(`prompt-sync`)()

let numero = parseFloat(prompt("digite um numero:"))

if (numero % 2 == 0) {
    console.log("par")
}else{
console.log("impar")
}