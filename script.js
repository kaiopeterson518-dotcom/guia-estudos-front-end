const blocosDeCodigo = document.querySelectorAll("pre");

blocosDeCodigo.forEach((bloco) => {

    // Cria o botão
    const botao = document.createElement("button");

    botao.textContent = "📋 Copiar";

    // Adiciona uma classe ao botão
    botao.classList.add("botao-copiar");

    // Coloca o botão dentro do bloco
    bloco.appendChild(botao);

    // Quando clicar no botão
    botao.addEventListener("click", async () => {

        // Pega somente o código
        const codigo = bloco.querySelector("code").innerText;

        // Copia para a área de transferência
        await navigator.clipboard.writeText(codigo);

        // Muda o texto do botão
        botao.textContent = "✅ Copiado!";

        // Depois de 2 segundos volta ao normal
        setTimeout(() => {
            botao.textContent = "📋 Copiar";
        }, 2000);

    });

});