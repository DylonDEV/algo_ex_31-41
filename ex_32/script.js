const numero = parseFloat(prompt("Digite um número:"));
const elevado2 = Math.pow(numero, 2);
const elevado3 = Math.pow(numero, 3);
const elevado4 = Math.pow(numero, 4);
const elevado5 = Math.pow(numero, 5);

document.getElementById("result").innerText = `O número ${numero} elevado a 2 é ${elevado2}, elevado a 3 é ${elevado3}, elevado a 4 é ${elevado4} e elevado a 5 é ${elevado5}.`;
console.log({ numero, elevado2, elevado3, elevado4, elevado5 });