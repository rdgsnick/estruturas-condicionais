import leia from 'readline-sync';

var senhaPadrao = "1234";
var senhaUsuario = leia.question("DIGITE A SUA SENHA: ");

if(senhaUsuario === senhaPadrao){
    console.log("ACESSO PERMITIDO!!!")
}else {
    console.log("ACESSO NEGADO!!!")
}

// operador ternario / estrutura condicional

var idade =22
var emaior = idade >= 18 ? "maior de idade" : "menor de idade"
console.log(emaior)

//ou 
console.log(idade >= 18 ? "maior de idade " : "menor de idade")

