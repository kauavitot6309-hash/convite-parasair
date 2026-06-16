const btnSim = document.getElementById("sim");
const btnNao = document.getElementById("nao");
const mensagem = document.getElementById("mensagem");

btnSim.addEventListener("click", () => {
    mensagem.innerHTML =
        "Perfeito! ❤️ Me chama no Instagram @kaua_vitor110 para marcarmos o dia.";

    window.open(
        "https://www.instagram.com/kaua_vitor110",
        "_blank"
    );
});

btnNao.addEventListener("click", () => {

    const resposta = confirm(
        "Tem certeza? 😢"
    );

    if (resposta) {
        // Se clicar em SIM no aviso
        mensagem.innerHTML =
            "Tudo bem. Obrigado por responder.";
    } else {
        // Se clicar em NÃO no aviso
        mensagem.innerHTML = "";
    }
});

function criarCoracao() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 25 + 15) + "px";
    heart.style.animationDuration = (Math.random() * 4 + 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(criarCoracao, 300);