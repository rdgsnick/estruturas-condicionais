import leia from 'readline-sync'

// Faça um programa de computador que realiza o cálculo do salário dos funcionários que é
// composto por um salário fixo mais uma certa porcentagem pela qtd de dependentes do
// funcionário. Solicite o nome do funcionário, salário fixo e também a quantidade de
// dependentes e por fim exiba o seu salário final.
// 0 Dependente 2%
// 1 Dependente 5%
// 2 Dependentes 7%
// 3 Dependentes 10%
// 4 ou mais dependentes 15%

var funcionario = leia.question("qual seu nome? ")
var salario = leia.questionInt("quanto voce recebe? ")
var dependentes = leia.questionInt(" qual a quantidade de dependentes ")

if( dependentes == 0 ){
    var salariof = salario * 1.02
    console.log("o salario de "+ funcionario + " agora é " + salariof.toFixed(2) )
}
else if( dependentes == 1 ){
    var salariof = salario * 1.05
    console.log("o salario de "+ funcionario + " agora é " + salariof.toFixed(2) )
}
else if( dependentes == 2 ){
    var salariof = salario * 1.07
    console.log("o salario de "+ funcionario + " agora é " + salariof.toFixed(2) )
}
else if( dependentes == 3 ){
    var salariof = salario * 1.10
    console.log("o salario de "+ funcionario + " agora é " + salariof.toFixed(2) )
}
else if( dependentes >= 4 ){
    var salariof = salario * 1.15
    console.log("o salario de "+ funcionario + " agora é " + salariof.toFixed(2) )
}
