const numero = parseFloat(prompt("Digite um número:"));
const raizQuadrada = Math.sqrt(numero);
const raizCubica = Math.cbrt(numero);

document.getElementById("result1").innerText = `A raiz quadrada de ${numero} é ${raizQuadrada}.`;
document.getElementById("result2").innerText = `A raiz cúbica de ${numero} é ${raizCubica}.`;

console.log({ numero, raizQuadrada, raizCubica });