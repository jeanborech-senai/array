const prompt = require('prompt-sync')();

const n = parseInt(prompt('Digite um número: '));
let soma = 0;

for (let i = n; i >= 1; i--) {
    const valor = parseInt(prompt(`Digite um número ${i}: `));
    soma = soma + valor;

}

console.log(`Total: ${soma} `);
