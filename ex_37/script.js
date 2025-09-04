const baseMaior = parseFloat(prompt("Digite o valor da base maior do trapézio:"));
const baseMenor = parseFloat(prompt("Digite o valor da base menor do trapézio:"));
const altura = parseFloat(prompt("Digite a altura do trapézio:"));

const area = ((baseMaior + baseMenor) * altura) / 2;
const mensagem = `A área do trapézio com base maior ${baseMaior}, base menor ${baseMenor} e altura ${altura} é ${area}.`;

document.getElementById("result").innerText = mensagem;
console.log({ baseMaior, baseMenor, altura, area });