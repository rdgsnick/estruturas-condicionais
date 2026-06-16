import leia from 'readline-sync'
var macascomp = leia.question("QUANTAS MAÇAS VC COMPROU NA LOJA DO SEU ZÉ? ")
if(macascomp < 12){
    console.log("O PREÇO A SER PAGADO É DE: " + "R$" + macascomp * 0.30)
} else if(macascomp >= 12){
       console.log("O PREÇO A SER PAGADO É DE: " + "R$" + macascomp * 0.25 )
}

var c1 = leia.question("QUAL SEU NOME? ")
var P1 = leia.questionFloat("QUANTO VC GASTOU " + c1 + "?")
var c2 = leia.question("QUAL SEU NOME? ")
var P2 = leia.questionFloat("QUANTO VC GASTOU " + c2 + "?")
var PP = P1 + P2
var media = PP / 2
console.log("O PREÇO PAGADO POR " + c1 + " E " + c2 + " É DE: " + PP)
console.log("A MEDIA DAS COMPRAS É DE: " + media)
if(P1 > 20){
    
}
if(P2 > 20){
    
}
