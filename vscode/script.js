const btn = document.getElementById("btn");
const msg = document.getElementById("mensagem");

const frases = [
  "Você é a melhor parte dos meus dias 💕",
  "Te amo mais do que café de manhã ☕",
  "Cada momento com você é mágico ✨",
  "Se eu pudesse, te abraçaria pra sempre 🤍"
];

btn.addEventListener("click", () => {
  const random = Math.floor(Math.random() * frases.length);
  msg.textContent = frases[random];
});
