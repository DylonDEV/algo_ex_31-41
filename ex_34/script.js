const num1 = parseFloat(prompt("Digite o primeiro número:"));
const num2 = parseFloat(prompt("Digite o segundo número:"));
const num3 = parseFloat(prompt("Digite o terceiro número:"));   
const num4 = parseFloat(prompt("Digite o quarto número:"));
 
const mediaPonderada = ((num1 * 1) + (num2 * 2) + (num3 * 3) + (num4 * 4)) / (1 + 2 + 3 + 4);

const mensagem = `Os numeros digitados foram: ${num1}, ${num2}, ${num3} e ${num4}. A média ponderada é ${mediaPonderada}.`;

document.getElementById("result").innerText = mensagem;