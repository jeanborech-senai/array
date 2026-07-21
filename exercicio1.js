const prompt = require('prompt-sync')();

const n = parseInt(prompt('Digite um número: '));

for (let i = 1; i <= n; i++) {
  console.log(i);
}

