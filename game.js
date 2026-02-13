let numero = Math.floor(Math.random() * 20) + 1;

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Adivina un número del 1 al 20");

rl.question("Escribe tu número: ", function(x) {

  x = Number(x); // convertir a número

  if (x === numero) {
    console.log("Correcto!");
  } else {
    if (x < numero) {
      console.log("Tibio");
    } else {
      console.log("Frío");
    }
  }

  rl.close();
});
