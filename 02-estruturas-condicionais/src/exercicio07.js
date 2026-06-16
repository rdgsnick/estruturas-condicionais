import leia from 'readline-sync'
// No nosso ano, temos meses que tem 31, 30 e 29/28 dias. Crie um programa que ao receber um
// número inteiro representando o mês ele informe quantos dias tem esse mês. 

var mesu = leia.questionInt("qual seu mes? ")

if (
    mesu === 1 || mesu === 3 || mesu === 5 || mesu === 7 || mesu === 8 || mesu === 10 || mesu === 12)
console.log("seu mes tem 31 dias") 
else if (
    mesu === 1 || mesu === 6 || mesu === 9 || mesu === 11 )
console.log("seu mes tem 30 dias") 
else if (
    mesu === 2 )
console.log("seu mes tem 28 ou 29 dias") 
else{
    console.log('escolhe um mes mano')
}