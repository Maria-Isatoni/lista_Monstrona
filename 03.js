const prompt = require(`prompt-sync`)()

let salario= parseFloat (prompt("qual foi o aumento do salario?"))

let resultado = (salario * 1.15)

console.log(` o aumento do seu salario foi de: ${resultado}`)