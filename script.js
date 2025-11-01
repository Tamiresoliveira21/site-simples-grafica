let index = 0;
const imagens = document.querySelector(".carousel");
const totalImagens = document.querySelectorAll(".carousel img").length;

function mudarImagem(direcao) {
    index += direcao;
    
    if (index < 0) {
        index = totalImagens - 1;
    } else if (index >= totalImagens) {
        index = 0;
    }

    imagens.style.transform = `translateX(${-index * 100}%)`;
}
