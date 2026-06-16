import leia, { keyInSelect } from 'readline-sync'
// Você está fazendo um software para o cadastro da viagem da turma. Escreva um programa
// que solicite ao usuário sua idade e verifique se ele é maior de idade. Se for maior de idade,
// peça o nome completo. Caso contrário, peça a permissão dos pais e depois o nome completo
// dousuário
var idade = leia.questionInt("qual sua idade? ")

if(idade >= 18){
  var nomec =  leia.question("qual seu nome completo? ")
  console.log("cadastro realizado"+ nomec)
}
else
{
    var autorizacao = leia.keyInSelect(["Sim", "Não"], "Possui autorização dos pais?");

   if(autorizacao === 0 ){
  var nomec = leia.question("qual seu nome completo? ")
    console.log("cadastro realizado"+ nomec)
   }else{
    console.log("banido")
   }

}