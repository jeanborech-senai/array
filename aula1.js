//require significa "requisitar"
//Em JavaScript (Node.js), ela é usada para importar códigos que já foram criados
//Node.js, por favor, procure a biblioteca chamada prompt-sync e me entregue ela para eu usar


//const prompt = require('prompt-sync')({ sigint: true }); se for true, o programa vai parar se apertar Ctrl + C
//const prompt = require('prompt-sync')({ sigint: true });




//O prompt-sync sempre retorna string. Você precisa converter manualmente quando quiser número ).
//SHIFT + ALT + SETA PARA BAIXO --> copiar linha inteira para linha abaixoooooo
const prompt = require('prompt-sync')();

const nome = prompt('Qual é o seu nome? ');
const idade = Number(prompt('Qual é o sua idade? '));
const altura = Number(prompt('Qual é o sua altura? '));
const altura2 = parseInt(prompt('Qual é o sua altura2? '));
const altura3 = parseFloat(prompt('Qual é o sua altura3? '));


console.log(`Seu nome é ${nome} e sua idade é ${idade} anos e sua altura é +
${altura} cm e ${altura2} cm e ${altura3} cm`);
//console.log("Seu nome é " + nome + " e sua idade é " + idade + " anos");
//console.log(`Seu nome é ${nome} e sua idade é ${idade}`);

