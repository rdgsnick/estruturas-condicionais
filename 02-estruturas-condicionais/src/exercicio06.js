import leia from 'readline-sync'

// Uma empresa abriu uma linha de crédito para os funcionários. O valor da prestação não
// pode ultrapassar 30% do salário. Faça um programa que receba o salário, o valor do
// empréstimo e o número de prestações e informe se o empréstimo pode ser concedid

var salario = leia.questionInt('qual é o seu salario ')
var emprestimo = leia.questionInt("quanto voce quer pegar de emprestimo?  ")
var prestaçoes = leia.questionInt(' quantas prestações? ')

var vprestaçoes = emprestimo / prestaçoes 

if (vprestaçoes <= salario * 0.30 ){
    console.log ("o emprestimo pode ser concedido ")
}else{
    console.log(' emprestimo nao foi aprovado')
}