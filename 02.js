const prompt = require(`prompt-sync`)()

let idade= parseFloat (prompt("qual idade você quer colocar ?"))

let resultado = (idade * 365)

console.log(`a sua idade em dias é ${resultado}`)