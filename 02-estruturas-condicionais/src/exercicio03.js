import leia from "readline-sync"

var placa = leia.question("qual o ultimo numero da placa do seu carro?")
var ud = placa[placa.lenght -1]
if(placa === '0' || placa === '1'){
    console.log("voce nao pode rodar na segunda feira")
}
else if(placa === '2' || placa === '3'){
    console.log("voce nao pode rodar na terça")
}
else if(placa === '5' || placa === '4'){
    console.log("voce nao pode rodar na quarta")
}
else if(placa === '6' || placa === '7'){
    console.log("voce nao pode rodar na quinta")
}
else if(placa === '8' || placa === '9'){
    console.log("voce nao pode rodar na sexta")
}
switch(placa){
case '0':
case '1':
console.log("voce nao pode rodar na segunda feira")
break;
case '2':
case '3':
console.log("voce nao pode rodar na terça")
break;
case '4':
case '5':
console.log("voce nao pode rodar na quarta")
break;
case '6':
case '7':
console.log("voce nao pode rodar na quinta")
break;
case '8':
case '9':
console.log("voce nao pode rodar na sexta")
break;
}

var mensagem = placa ==='0' || placa === '1' ? 'voce nao pode rodar na segunda':
     mensagem = placa ==='2' || placa === '3' ? 'voce nao pode rodar na terça' :
     mensagem = placa ==='4' || placa === '5' ? 'voce nao pode rodar na quarta':
     mensagem = placa ==='6' || placa === '7' ? 'voce nao pode rodar na quinta':
     mensagem = placa ==='8' || placa === '9' ? 'voce nao pode rodar na sexta':
     "numero invalido"
     console.log( mensagem)
     