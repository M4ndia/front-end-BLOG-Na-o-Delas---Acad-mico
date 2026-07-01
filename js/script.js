const jogos = document.getElementById("jogos");

jogos.innerHTML = `
    
    <div class="floating-game-card">

        <small>PRÓXIMO JOGO</small>

        <h2>
            Flamengo
            <span>vs</span>
            Fluminense
        </h2>

        <p>🏆 Brasileirão</p>

        <p>📅 26/05 - 18:30</p>

        <div id="contador"></div>

    </div>

`;

function atualizarContador(){

    const dataJogo = new Date("2026-05-26T18:30:00");
    const agora = new Date();

    const diferenca = dataJogo - agora;

    if (diferenca <= 0) {
    document.getElementById("contador").innerHTML = "⏳ Jogo encerrado";
    return;
}

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    const horas = Math.floor(
        (diferenca % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferenca % (1000 * 60 * 60))
        / (1000 * 60)
    );

    document.getElementById("contador").innerHTML = `
        ⏳ ${dias}d ${horas}h ${minutos}m
    `;
}

setInterval(atualizarContador, 1000);

atualizarContador();

const menuToggle = document.querySelector(".menu-toggle");

const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {

    menu.classList.toggle("active");

});