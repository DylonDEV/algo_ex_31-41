const baseTriangulo = parseFloat(prompt("Digite a base do triângulo (em cm):"));
const alturaTriangulo = parseFloat(prompt("Digite a altura do triângulo (em cm):"));
const alturaPrisma = parseFloat(prompt("Digite a altura do prisma (em cm):"));

const volume = (baseTriangulo * alturaTriangulo / 2) * alturaPrisma;
const mensagem = `O volume do prisma de base triangular com base ${baseTriangulo}, altura ${alturaTriangulo} e altura do prisma ${alturaPrisma} é ${volume}.`;

document.getElementById("result").innerText = mensagem;
console.log({ baseTriangulo, alturaTriangulo, alturaPrisma, volume });