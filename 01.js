const prompt = require(`prompt-sync`)()

let nota1 = parseFloat (prompt("digite a sua primeira nota"))
let nota2 = parseFloat (prompt("digite a sua segunda nota"))

let resultado = (nota1+nota2)/2

console.log(`a média é ${resultado}`)