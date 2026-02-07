function mostrarResposta(numero) {
    const respostaSelecionada = document.getElementById("resposta" + numero);
    const respostas = document.querySelectorAll(".resposta");

    const estaVisivel =
        respostaSelecionada &&
        respostaSelecionada.style.display === "block";

    respostas.forEach(resposta => {
        resposta.style.display = "none";
    });

    if (!estaVisivel && respostaSelecionada) {
        respostaSelecionada.style.display = "block";
    }
}
