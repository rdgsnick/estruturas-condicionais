import leia from 'readline-sync'

// Desenvolva um algoritmo, que com base na quantidade de gols feitos por dois times em uma
// partida, deve informar se houve EMPATE, ou se foi uma PARTIDA NORMAL ou se houve uma
// GOLEADA.
// Diferença de gols for 0 – EMPATE
// Diferença de gols 1, 2 ou 3 – PARTIDA NORMAL
// Diferença de gols > 4 – GOLEADA

var gols1 = leia.questionInt("quantos gols o time 1 fez? ")
var gols2 = leia.questionInt("quantos gols o time 2 fez? ")

var Diferença = Math.abs (gols1 - gols2)
if (Diferença === 0){
    console.log("empate")
}else if (Diferença >= 1 && Diferença <= 3){
    console.log('partida normal')
}else{
    console.log('goleada')
}