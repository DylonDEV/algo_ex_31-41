const a = Number(prompt("Digite a medida do lado A do paralelepípedo:"));
const b = Number(prompt("Digite a medida do lado B do paralelepípedo:"));
const c = Number(prompt("Digite a medida do lado C do paralelepípedo:"));

const volume = a * b * c;

const mensagem = `As medidas dos lados do paralelepípedo são: A = ${a}, B = ${b} e C = ${c}. O volume do paralelepípedo é ${volume}.`;

document.getElementById("result").innerText = mensagem;
console.log({ a, b, c, volume });