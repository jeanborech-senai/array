const prompt = require('prompt-sync')();

const __ = parseInt(prompt('Quantos números? '));

// Lê o primeiro antes do for e usa como ponto de partida
const ____ = parseInt(prompt('Digite o número 1: '));
let ____ = _____;

// O for começa do 2, porque o 1 já foi lido
for (let i = 2; i <= n; i++) {
  const valor = _____(prompt(`Digite o número ${i}: `));
  if (___ > ___) {
    maior = valor;
   //Se o número digitado for maior que o maior encontrado até agora, atualize a variável maior com esse novo número  
  }
}
console.log(`O maior número foi: ${maior}`);

