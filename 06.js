const prompt = require(`prompt-sync`)()

let nota = parseFloat(prompt("Digite a nota :"))
let frequencia = parseFloat(prompt("Digite a sua frequencia :"))

if (nota >= 7 && frequencia >= 75) {
    console.log("aprovado")
}else{
    console.log("reprovado")
}