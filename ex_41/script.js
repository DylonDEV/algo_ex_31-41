const raio = parseFloat(prompt("Digite o raio do círculo:"));
const area = Math.PI * Math.pow(raio, 2);
const volume = (4/3) * Math.PI * Math.pow(raio, 3);

const mensagem = `A área do círculo com raio ${raio} é ${area.toFixed(2)} e o volume da esfera é ${volume.toFixed(2)}.`;

document.getElementById("result").innerText = mensagem;
console.log({ raio, area, volume });