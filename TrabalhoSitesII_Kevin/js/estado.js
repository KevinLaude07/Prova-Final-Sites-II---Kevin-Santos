/* estado.js
   Dados que mudam durante o uso da loja: usuario logado e
   carrinho. Tudo e salvo no localStorage do navegador.
   Tambem contem a regra de calculo do total e do desconto. */

const CHAVE_CARRINHO = 'carrinhoUnlocked';
const CHAVE_USUARIO = 'usuarioUnlocked';

// Regra do desconto: 15% sobre os jogos quando houver 3 ou mais.
const DESCONTO_PERCENTUAL = 0.15;
const MINIMO_JOGOS_DESCONTO = 3;

let usuarioLogado = carregarUsuario();
let carrinho = carregarCarrinho();

/* Usuario */

function carregarUsuario() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_USUARIO) || 'null');
    } catch {
        return null;
    }
}

function estaLogado() {
    return Boolean(usuarioLogado && usuarioLogado.email);
}

function entrar(nome, email) {
    usuarioLogado = { nome, email };
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuarioLogado));
}

function sair() {
    usuarioLogado = null;
    localStorage.removeItem(CHAVE_USUARIO);
}

/* Carrinho */

// Le o carrinho salvo e descarta itens invalidos.
// Cada item do carrinho tem o formato { id, quantidade }.
function carregarCarrinho() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || '[]');

        return salvo
            .filter(item => produtoPorId(item.id) && Number(item.quantidade) > 0)
            .map(item => ({
                id: Number(item.id),
                quantidade: Math.floor(Number(item.quantidade))
            }));
    } catch {
        return [];
    }
}

function salvarCarrinho() {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function adicionarAoCarrinho(id) {
    const item = carrinho.find(i => i.id === Number(id));

    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({ id: Number(id), quantidade: 1 });
    }

    salvarCarrinho();
}

function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== Number(id));
    salvarCarrinho();
}

// "variacao" e +1 ou -1. Se a quantidade chegar a zero, o item sai.
function alterarQuantidade(id, variacao) {
    const item = carrinho.find(i => i.id === Number(id));

    if (!item) return;

    item.quantidade += Number(variacao);

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
        return;
    }

    salvarCarrinho();
}

function esvaziarCarrinho() {
    carrinho = [];
    salvarCarrinho();
}

function quantidadeTotalCarrinho() {
    return carrinho.reduce((soma, item) => soma + item.quantidade, 0);
}

/* Calculo dos valores */

// Retorna tudo que as telas precisam mostrar:
// { subtotal, quantidadeJogos, desconto, total }
function calcularResumo() {
    let subtotal = 0;
    let quantidadeJogos = 0;
    let subtotalJogos = 0;

    carrinho.forEach(item => {
        const produto = produtoPorId(item.id);
        const valorItem = produto.preco * item.quantidade;

        subtotal += valorItem;

        // Consoles e controles nao contam para o desconto.
        if (produto.tipo === 'jogo') {
            quantidadeJogos += item.quantidade;
            subtotalJogos += valorItem;
        }
    });

    const desconto = quantidadeJogos >= MINIMO_JOGOS_DESCONTO
        ? subtotalJogos * DESCONTO_PERCENTUAL
        : 0;

    return {
        subtotal,
        quantidadeJogos,
        desconto,
        total: subtotal - desconto
    };
}
