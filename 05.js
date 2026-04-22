const prompt = require(`prompt-sync`)()

let nascimento = parseFloat(prompt("digite seu ano de nascimento :"))
let anoAtual = 2026;

let idade = 2026 - nascimento

if (idade >= 18) {
    console.log("Você é maior de idade")
}else{
    console.log("você é menor de idade")
}