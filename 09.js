const prompt = require(`prompt-sync`)()

const tabuada = parseInt(prompt(" Até quantos numeros deseja saber os pares entre 0 e ele ?:"))


for (let contador = 0; contador < 10; contador ++) {
    console.log(`${tabuada} x ${contador} = ${tabuada * contador}`)
    
}