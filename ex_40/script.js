const raio = parseFloat(prompt("Digite o raio do cilindro:"));
const altura = parseFloat(prompt("Digite a altura do cilindro:"));

const areaBase = Math.PI * Math.pow(raio, 2);
const volume = areaBase * altura;

const mensagem = `O volume do cilindro com raio ${raio} e altura ${altura} é ${volume.toFixed(2)}.`;

document.getElementById("result").innerText = mensagem;
console.log({ raio, altura, areaBase, volume });