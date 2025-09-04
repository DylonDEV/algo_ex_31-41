const raioMaior = parseFloat(prompt("Digite o raio maior da coroa circular:"));
const raioMenor = parseFloat(prompt("Digite o raio menor da coroa circular:"));

const areaMaior = Math.PI * Math.pow(raioMaior, 2);
const areaMenor = Math.PI * Math.pow(raioMenor, 2);

const areaCoroa = areaMaior - areaMenor;

document.getElementById("result").innerText = `A área da coroa circular é ${areaCoroa}.`;
console.log({ raioMaior, raioMenor, areaMaior, areaMenor, areaCoroa });