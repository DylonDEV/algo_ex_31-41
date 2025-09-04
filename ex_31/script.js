const numero = Number(prompt("Digite um número:"));
const raiz = Math.sqrt(numero);

document.getElementById("result").innerText = `A raiz quadrada de ${numero} é ${raiz}`;
console.log({ numero, raiz });