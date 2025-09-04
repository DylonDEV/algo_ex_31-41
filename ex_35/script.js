const raio = parseFloat(prompt("Digite o raio do círculo:"));
const area = Math.PI * Math.pow(raio, 2);
const perimetro = 2 * Math.PI * raio;

const mensagem = `O raio do círculo é ${raio}. A área do círculo é ${area}. O perímetro do círculo é ${perimetro}.`;

document.getElementById("result").innerText = mensagem;
console.log({ raio, area, perimetro });