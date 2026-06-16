import leia from  'readline-sync'

var doaçao = leia.keyInSelect(['R$:10', ' R$ 25', 'R$ 50', 'outro valor'], 'quanto deseja doar? ' )
 
if(doaçao === 3) {
   var doaçao4 =  leia.questionInt("qual o valor que voce gostaria de doar? ")
    console.log("muito obrigado por doar R$" + doaçao4)
}
else if (doaçao === 0){
    console.log(" voce doou R$10 muito obrigado pela doaçao ")
}
else if (doaçao === 1){
    console.log(" voce doou R$25 muito obrigado pela doaçao ")
}
else if (doaçao === 2){
    console.log(" voce doou R$50 muito obrigado pela doaçao ")
}else{
    console.log("selecione uma opcao valida")
}
