const prompt = require(`prompt-sync`)()

let estudante = prompt("você é estudante ?")
let idade = prompt("você tem mais de 60 anos ?")

if (estudante == "sim" || idade == "sim") {
  console.log(" Você recebera o desconto")
}else{
    console.log("Você nao recebera o desconto")
}
