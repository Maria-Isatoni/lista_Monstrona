const prompt = require(`prompt-sync`)()

let repetir = true
let soma = 0
let valor = 0
while(repetir == true){
    let pergunta = prompt("deseja informar um numero ?")
    if (pergunta == "sim" || pergunta == "SIM" || pergunta =="Sim") {
       soma += parseFloat(prompt("qual o numero que deseja colocar ?")) 
       VALOR++
    }else{
    repetir = "0"

    }
}
console.log("A soma dos numeros é ${(soma)}")