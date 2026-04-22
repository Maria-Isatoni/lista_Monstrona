const prompt = require(`prompt-sync`)()

const senhaSalva = "1234"

let entrada = prompt("Digite a senha :")

if (entrada == senhaSalva) {
    console.log ("acesso permitido" )
}else{
    console.log ("acesso negado")
}