function CriarBotaoMenu(texto,link){
    return `
    <a href="${link}" class="botao-menu">
    ${texto} </a>
    `;
}
const menu = document.getElementById("menu");
menu.innerHTML += CriarBotaoMenu("inicio","index.html");
menu.innerHTML += CriarBotaoMenu("produtos","produtos.html");
menu.innerHTML += CriarBotaoMenu("contato","contato.html");

function criarCard(titulo, texto){
    return`
        <div class="card">
            <h2>${titulo}</h2>
            <p>${texto}</p>
        </div>
    `;
}
const conteudo = document.getElementById("conteudo");