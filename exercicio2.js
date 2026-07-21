const prompt = require('prompt-sync')();

const n = parseInt(prompt('Tabuada de qual número? '));

for (let i = 1; i <= 10; i++) {
  console.log(`${n} x ${i} = ${n * i}`);
}
