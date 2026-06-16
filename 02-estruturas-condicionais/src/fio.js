import leia from "readline-sync"

console.log("-------------desafio dos fios-------------")
var comecar = leia.keyInSelect(["sim", "nao"],"voce esta pronto?")
if(comecar === 0){
    console.log("vamos começar o jogo ")
}else {
console.log("FAAAAAAAAAAAAAH")
process.exit()
}
var fioal = Math.floor(Math.random() * 4) 

var tentativas = 5

do{
   
    var escolha = leia.keyInSelect(
        ["branco"," verde", "azul", "vermelho"], 
        "escolha uma cor "
    )
    if(escolha === fioal){
        console.log("voce ganhou o jogo era o fio  "+ (fioal +1))
        break
    }
    tentativas--
    console.log ("fio errado tente de novo")
    console.log("tentativas restantes" + tentativas)
  

}while(tentativas > 0)
    if(tentativas === 0){
        console.log("voce explodiu seu pais ")
    }