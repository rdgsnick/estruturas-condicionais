import leia from "readline-sync"

var m1 = leia.questionFloat("quantas moedas de um real voce tem? ")

var m50 = leia.questionFloat('quantas moedas de cinquenta centavos voce tem? ')

var m25 = leia.questionFloat("quantas moedas de vinte e cinco centavos voce tem? ")

var m10 = leia.questionFloat("quantas moedas de 10 centavos voce tem? ")

var m5 = leia.questionFloat("quantas moedas de 5 centavos voce tem? ")

var dinheiro = m1 * 1 + m50 *0.50 + m25 *0.25 + m10 *0.10 + m5*0.05

console.log("voce tem "+ dinheiro.toFixed(2) + " reais em seu cofre")

var compra = leia.questionInt("quanto custa o produto que quer comprar? ")

if (dinheiro >= compra){ 
    console.log("voce pode comprar o produto, parabens ")

}else{ 
    console.log("voce nao pode comprar seu pobre")
}