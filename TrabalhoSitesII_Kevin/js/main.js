/* main.js
   Ponto de partida do site: define quais telas existem (rotas),
   trata os cliques da loja e controla o cabecalho.
   Deve ser o ultimo script carregado no index.html. */

/* Rotas
   O endereco depois do "#" decide a tela. Exemplos:
   #home | #plataforma/PS5 | #produto/4 | #carrinho */

const rotas = {
    home: paginaInicio,
    plataforma: paginaPlataforma,
    categoria: paginaCategoria,
    produto: paginaDetalhes,
    carrinho: paginaCarrinho,
    checkout: paginaCheckout,
    login: paginaLogin,
    sair: paginaSair,
    sobre: paginaSobre,
    contato: paginaContato
};

function navegar() {
    let pagina;
    let parametro;

    try {
        [pagina, parametro] = decodeURIComponent(location.hash.slice(1)).split('/');
    } catch {
        paginaErro();
        return;
    }

    const nomeRota = pagina || 'home';

    if (Object.hasOwn(rotas, nomeRota)) {
        rotas[nomeRota](parametro);
    } else {
        paginaErro();
    }

    atualizarCabecalho();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function paginaSair() {
    sair();
    atualizarCabecalho();
    location.hash = 'home';
}

/* Cabecalho */

function atualizarCabecalho() {
    document.getElementById('cartCount').textContent = quantidadeTotalCarrinho();

    document.querySelector('.login-link').textContent =
        estaLogado() ? 'Minha conta' : 'Login';
}

/* Acoes que exigem login
   Adicionar ao carrinho, comprar e finalizar so funcionam com
   o usuario logado. Se ele nao estiver, a acao fica guardada
   e e executada logo depois do login. */

let acaoPendente = null;
let rotaAnterior = 'home';

function executarAcao(acao) {
    if (acao.tipo === 'adicionar') {
        adicionarAoCarrinho(acao.id);
        atualizarCabecalho();
        mostrarAviso(`${produtoPorId(acao.id).nome} foi adicionado ao carrinho.`);
    }

    if (acao.tipo === 'comprar') {
        adicionarAoCarrinho(acao.id);
        atualizarCabecalho();
        location.hash = 'checkout';
    }

    if (acao.tipo === 'checkout') {
        location.hash = 'checkout';
    }
}

function solicitarAcao(acao) {
    if (estaLogado()) {
        executarAcao(acao);
        return;
    }

    acaoPendente = acao;
    rotaAnterior = location.hash.slice(1) || 'home';

    mostrarAviso('Faça login ou crie sua conta para continuar a compra.');
    location.hash = 'login';
}

// Chamada pela tela de login depois que o usuario entra.
function continuarAposLogin() {
    const acao = acaoPendente;

    acaoPendente = null;

    if (!acao) {
        location.hash = 'home';
        return;
    }

    // Quem estava apenas adicionando um item volta para onde estava.
    if (acao.tipo === 'adicionar') {
        location.hash = rotaAnterior;
    }

    executarAcao(acao);
}

/* Eventos */

function atualizarCarrinhoNaTela() {
    atualizarCabecalho();
    paginaCarrinho();
}

// Um unico "ouvinte" trata todos os botoes que sao criados
// dinamicamente dentro de <main id="app">.
app.addEventListener('click', evento => {
    const botaoAdicionar = evento.target.closest('[data-add]');
    const botaoComprar = evento.target.closest('[data-buy]');
    const botaoRemover = evento.target.closest('[data-remove]');
    const botaoQuantidade = evento.target.closest('[data-quantity]');
    const botaoFinalizar = evento.target.closest('#finalizarCompra');

    if (botaoAdicionar) {
        solicitarAcao({ tipo: 'adicionar', id: botaoAdicionar.dataset.add });

    } else if (botaoComprar) {
        solicitarAcao({ tipo: 'comprar', id: botaoComprar.dataset.buy });

    } else if (botaoRemover) {
        removerDoCarrinho(botaoRemover.dataset.remove);
        atualizarCarrinhoNaTela();

    } else if (botaoQuantidade) {
        alterarQuantidade(botaoQuantidade.dataset.quantity, botaoQuantidade.dataset.change);
        atualizarCarrinhoNaTela();

    } else if (botaoFinalizar) {
        solicitarAcao({ tipo: 'checkout' });
    }
});

/* Pesquisa */

function pesquisar() {
    const termo = document.getElementById('searchInput').value.trim();

    if (termo) {
        paginaPesquisa(termo);
    }
}

document.getElementById('searchButton').addEventListener('click', pesquisar);

document.getElementById('searchInput').addEventListener('keydown', evento => {
    if (evento.key === 'Enter') {
        pesquisar();
    }
});

/* Menu para celular */

const navegacao = document.getElementById('navigation');
const botaoMenu = document.getElementById('menuToggle');

function alternarMenu(abrir) {
    navegacao.classList.toggle('open', abrir);
    botaoMenu.setAttribute('aria-expanded', String(abrir));
    botaoMenu.textContent = abrir ? '×' : '☰';
}

botaoMenu.addEventListener('click', () => {
    alternarMenu(!navegacao.classList.contains('open'));
});

// Ao tocar em um link do menu, ele fecha.
navegacao.addEventListener('click', evento => {
    if (evento.target.closest('a')) {
        alternarMenu(false);
    }
});

/* Inicializacao */

window.addEventListener('hashchange', navegar);

navegar();
