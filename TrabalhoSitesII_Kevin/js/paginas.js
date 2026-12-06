/* paginas.js
   Cada funcao "pagina..." monta o HTML de uma tela e o coloca
   dentro de <main id="app">. A escolha de qual tela mostrar
   e feita em main.js, de acordo com o endereco (#hash). */

const app = document.getElementById('app');

// Guarda o HTML da pagina inicial que ja esta escrito no index.html,
// para poder voltar a ele depois de navegar por outras telas.
const homeOriginal = app.innerHTML;

const PLATAFORMAS = ['PS5', 'PS4', 'PS3', 'PS2'];
const PRECO_MAXIMO_OFERTAS = 150;

const OPCOES_ORDEM = [
    ['padrao', 'Mais relevantes'],
    ['menor', 'Menor preço'],
    ['maior', 'Maior preço'],
    ['vendas', 'Mais vendidos']
];

/* Pecas reutilizaveis */

function imagemProduto(produto) {
    return `
        <img
            src="${produto.imagem}"
            alt="${escaparHtml(produto.nome)}"
            loading="lazy"
            onerror="this.hidden=true;this.nextElementSibling.hidden=false"
        >
        <span class="product-placeholder" hidden>Imagem indisponível</span>
    `;
}

function cartaoProduto(produto) {
    return `
        <article class="product-card">
            <a href="#produto/${produto.id}">
                <div class="product-image">
                    ${imagemProduto(produto)}
                </div>
            </a>

            <div class="product-info">
                <span class="product-tag">${produto.categoria}</span>

                <h3>
                    <a href="#produto/${produto.id}">${produto.nome}</a>
                </h3>

                <p class="product-description">${produto.descricao}</p>

                <div class="product-price">${formatarPreco(produto.preco)}</div>

                <p class="product-sales">${produto.vendas} vendas</p>

                <div class="product-actions">
                    <button
                        class="add-cart"
                        data-add="${produto.id}"
                        aria-label="Adicionar ${escaparHtml(produto.nome)} ao carrinho"
                    >🛒</button>

                    <button class="buy-button" data-buy="${produto.id}">
                        Comprar
                    </button>
                </div>
            </div>
        </article>
    `;
}

function gradeProdutos(lista) {
    if (!lista.length) {
        return `
            <div class="empty-state">
                <h2>Nenhum produto encontrado</h2>
                <p>Tente outra pesquisa ou explore as categorias da loja.</p>
                <a href="#home" class="button button-primary">Voltar ao início</a>
            </div>
        `;
    }

    return lista.map(cartaoProduto).join('');
}

function ordenarProdutos(lista, criterio) {
    const copia = [...lista];

    if (criterio === 'menor') copia.sort((a, b) => a.preco - b.preco);
    if (criterio === 'maior') copia.sort((a, b) => b.preco - a.preco);
    if (criterio === 'vendas') copia.sort((a, b) => b.vendas - a.vendas);

    return copia;
}

function avisoDesconto(resumo) {
    if (resumo.desconto > 0) {
        return `
            <p class="discount-notice" role="status">
                Desconto de 15% aplicado automaticamente na compra de 3 ou mais jogos!
            </p>
        `;
    }

    return `
        <p class="discount-hint">
            Adicione 3 jogos ou mais e ganhe 15% de desconto automaticamente.
        </p>
    `;
}

// Linhas de valores (subtotal, desconto, frete e total),
// usadas no carrinho e no checkout.
function htmlResumo(resumo) {
    return `
        ${avisoDesconto(resumo)}

        <div class="summary-row">
            <span>Subtotal</span>
            <strong>${formatarPreco(resumo.subtotal)}</strong>
        </div>

        ${resumo.desconto > 0 ? `
            <div class="summary-row">
                <span>Desconto (15%)</span>
                <strong>− ${formatarPreco(resumo.desconto)}</strong>
            </div>
        ` : ''}

        <div class="summary-row">
            <span>Frete</span>
            <span>Grátis</span>
        </div>

        <div class="summary-row summary-total">
            <span>Total</span>
            <strong>${formatarPreco(resumo.total)}</strong>
        </div>
    `;
}

function htmlItensDoPedido(itens) {
    return itens.map(item => `
        <div class="summary-row">
            <span>${item.quantidade}x ${item.nome}</span>
            <span>${formatarPreco(item.preco * item.quantidade)}</span>
        </div>
    `).join('');
}

/* Pagina inicial e listagens */

function paginaInicio() {
    app.innerHTML = homeOriginal;

    // Os destaques da home sao os consoles.
    document.getElementById('featuredProducts').innerHTML =
        produtos.filter(p => p.tipo === 'console').map(cartaoProduto).join('');
}

// Tela de listagem com contagem e ordenacao.
// "ordemInicial" define como a lista aparece ao abrir a tela.
function listar(titulo, lista, ordemInicial = 'padrao') {
    const tituloSeguro = escaparHtml(titulo);

    app.innerHTML = `
        <section class="page-container">
            <div class="breadcrumb">
                <a href="#home">Início</a> / ${tituloSeguro}
            </div>

            <span class="section-label">UNLOCKED GAME SYSTEMS</span>

            <h1 class="page-title">${tituloSeguro}</h1>

            <p class="page-description">
                Confira os produtos disponíveis em nossa loja.
            </p>

            <div class="toolbar">
                <span>${lista.length} produto(s) encontrado(s)</span>

                <label>
                    Ordenar:
                    <select id="ordenarProdutos">
                        ${OPCOES_ORDEM.map(([valor, texto]) => `
                            <option value="${valor}" ${valor === ordemInicial ? 'selected' : ''}>
                                ${texto}
                            </option>
                        `).join('')}
                    </select>
                </label>
            </div>

            <div class="product-grid" id="listaProdutos">
                ${gradeProdutos(ordenarProdutos(lista, ordemInicial))}
            </div>
        </section>
    `;

    const seletor = document.getElementById('ordenarProdutos');

    seletor.addEventListener('change', () => {
        document.getElementById('listaProdutos').innerHTML =
            gradeProdutos(ordenarProdutos(lista, seletor.value));
    });
}

// Jogos de uma geracao (PS5, PS4, PS3 ou PS2).
function paginaPlataforma(plataforma) {
    if (!PLATAFORMAS.includes(plataforma)) {
        paginaErro();
        return;
    }

    const jogos = produtos.filter(
        p => p.tipo === 'jogo' && p.categoria === plataforma
    );

    listar(`Jogos para ${plataforma}`, jogos);
}

// "Ofertas" mostra produtos baratos; as demais mostram uma categoria.
function paginaCategoria(nome) {
    if (nome === 'Ofertas') {
        const ofertas = produtos.filter(p => p.preco < PRECO_MAXIMO_OFERTAS);

        listar('Ofertas', ofertas, 'menor');
        return;
    }

    listar(nome, produtos.filter(p => p.categoria === nome));
}

function paginaPesquisa(termo) {
    const termoMinusculo = termo.toLocaleLowerCase('pt-BR');

    const encontrados = produtos.filter(p =>
        `${p.nome} ${p.categoria} ${p.tipo} ${p.descricao}`
            .toLocaleLowerCase('pt-BR')
            .includes(termoMinusculo)
    );

    listar(`Resultados para "${termo}"`, encontrados);
}

function paginaDetalhes(id) {
    const produto = produtoPorId(id);

    if (!produto) {
        paginaErro();
        return;
    }

    app.innerHTML = `
        <section class="page-container">
            <div class="breadcrumb">
                <a href="#home">Início</a> / ${produto.nome}
            </div>

            <div class="detail-layout">
                <div class="detail-image">
                    ${imagemProduto(produto)}
                </div>

                <div class="detail-content">
                    <span class="section-label">${produto.categoria}</span>

                    <h1>${produto.nome}</h1>

                    <p>${produto.descricao}</p>

                    <div class="detail-price">${formatarPreco(produto.preco)}</div>

                    <p>${produto.vendas} vendas realizadas</p>

                    <div class="product-actions">
                        <button
                            class="add-cart"
                            data-add="${produto.id}"
                            aria-label="Adicionar ${escaparHtml(produto.nome)} ao carrinho"
                        >🛒</button>

                        <button class="buy-button" data-buy="${produto.id}">
                            Comprar agora
                        </button>
                    </div>
                </div>
            </div>
        </section>
    `;
}

/* Carrinho */

function htmlItemCarrinho(item) {
    const produto = produtoPorId(item.id);

    return `
        <article class="cart-item">
            <div class="cart-item-image">
                ${imagemProduto(produto)}
            </div>

            <div class="cart-item-info">
                <span class="product-tag">${produto.categoria}</span>

                <h3>${produto.nome}</h3>

                <p>${formatarPreco(produto.preco)} cada</p>

                <button class="remove-button" data-remove="${produto.id}">
                    Remover produto
                </button>
            </div>

            <div class="quantity-control">
                <button data-quantity="${produto.id}" data-change="-1"
                        aria-label="Diminuir quantidade">−</button>

                <span>${item.quantidade}</span>

                <button data-quantity="${produto.id}" data-change="1"
                        aria-label="Aumentar quantidade">+</button>
            </div>

            <strong class="cart-line-total">
                ${formatarPreco(produto.preco * item.quantidade)}
            </strong>
        </article>
    `;
}

function paginaCarrinho() {
    if (!carrinho.length) {
        app.innerHTML = `
            <section class="page-container">
                <div class="empty-state">
                    <h2>Seu carrinho está vazio</h2>
                    <p>Explore nossos produtos e encontre sua próxima aventura.</p>
                    <a href="#home" class="button button-primary">Explorar produtos</a>
                </div>
            </section>
        `;
        return;
    }

    app.innerHTML = `
        <section class="page-container">
            <span class="section-label">SUA COMPRA</span>

            <h1 class="page-title">Meu carrinho</h1>

            <div class="cart-list">
                ${carrinho.map(htmlItemCarrinho).join('')}
            </div>

            <div class="cart-summary">
                ${htmlResumo(calcularResumo())}

                <button class="button button-primary checkout-button" id="finalizarCompra">
                    Finalizar compra →
                </button>
            </div>
        </section>
    `;
}

/* Checkout e confirmacao */

function paginaCheckout() {
    // Para finalizar a compra e preciso estar logado.
    if (!estaLogado()) {
        solicitarAcao({ tipo: 'checkout' });
        return;
    }

    if (!carrinho.length) {
        location.hash = 'carrinho';
        return;
    }

    const resumo = calcularResumo();

    const itens = carrinho.map(item => ({
        ...produtoPorId(item.id),
        quantidade: item.quantidade
    }));

    app.innerHTML = `
        <section class="page-container">
            <span class="section-label">FINALIZAÇÃO</span>

            <h1 class="page-title">Finalizar pedido</h1>

            <p class="page-description">
                Preencha seus dados para concluir a simulação.
            </p>

            <form class="checkout-form" id="checkoutForm">

                <div class="form-group">
                    <label for="nomeCliente">Nome completo</label>
                    <input id="nomeCliente" required minlength="3" placeholder="Seu nome"
                           value="${escaparHtml(usuarioLogado.nome || '')}">
                </div>

                <div class="form-group">
                    <label for="emailCliente">E-mail</label>
                    <input id="emailCliente" type="email" required placeholder="seuemail@email.com"
                           value="${escaparHtml(usuarioLogado.email || '')}">
                </div>

                <div class="form-group">
                    <label for="telefoneCliente">Telefone</label>
                    <input id="telefoneCliente" type="tel" required placeholder="(00) 00000-0000">
                </div>

                <div class="form-group">
                    <label for="enderecoCliente">Endereço</label>
                    <input id="enderecoCliente" required placeholder="Rua, número e cidade">
                </div>

                ${htmlPagamento(resumo.total)}

                <div class="cart-summary checkout-total">
                    ${htmlItensDoPedido(itens)}
                    ${htmlResumo(resumo)}
                </div>

                <p class="form-note">
                    Não informe dados reais de cartão. Esta loja demonstra
                    o fluxo de finalização do pedido.
                </p>

                <button type="submit" class="button button-primary">
                    Confirmar pedido
                </button>
            </form>
        </section>
    `;

    const formulario = document.getElementById('checkoutForm');

    iniciarPagamento(formulario);

    formulario.addEventListener('submit', evento => {
        evento.preventDefault();

        const pedido = {
            numero: `UGS-${Date.now().toString().slice(-6)}`,
            cliente: {
                nome: formulario.querySelector('#nomeCliente').value.trim(),
                endereco: formulario.querySelector('#enderecoCliente').value.trim()
            },
            pagamento: lerPagamento(formulario),
            itens,
            resumo
        };

        esvaziarCarrinho();
        atualizarCabecalho();
        paginaConfirmacao(pedido);
    });
}

function textoPagamento(pagamento, total) {
    if (pagamento.forma === 'PIX') {
        return 'PIX (pagamento simulado)';
    }

    const final = `cartão final ${pagamento.finalCartao}`;

    if (pagamento.forma === 'Crédito') {
        return `Crédito, ${final}: ${pagamento.parcelas}x de `
            + `${formatarPreco(total / pagamento.parcelas)} sem juros`;
    }

    return `Débito, ${final}`;
}

function paginaConfirmacao(pedido) {
    app.innerHTML = `
        <section class="page-container">
            <div class="success-message">
                <h1>Pedido realizado com sucesso!</h1>

                <p>Obrigado pela compra, ${escaparHtml(pedido.cliente.nome)}!</p>
                <p>Número do pedido: <strong>${pedido.numero}</strong></p>
                <p>Entrega em: ${escaparHtml(pedido.cliente.endereco)}</p>
                <p>Pagamento: ${textoPagamento(pedido.pagamento, pedido.resumo.total)}</p>

                <div class="order-items">
                    ${htmlItensDoPedido(pedido.itens)}
                </div>

                <p>Valor total: <strong>${formatarPreco(pedido.resumo.total)}</strong></p>
                <p>Pedido registrado nesta demonstração da loja.</p>
            </div>

            <a href="#home" class="button button-primary return-store">
                Voltar à loja
            </a>
        </section>
    `;
}

/* Conta */

function paginaLogin() {
    app.innerHTML = `
        <section class="page-container">
            <span class="section-label">SUA CONTA</span>

            <h1 class="page-title">Entrar</h1>

            <p class="page-description">
                Entre para adicionar produtos ao carrinho e concluir suas compras.
            </p>

            <form class="checkout-form" id="loginForm">

                <div class="form-group">
                    <label for="loginNome">Nome</label>
                    <input id="loginNome" required minlength="2" placeholder="Seu nome"
                           value="${escaparHtml(usuarioLogado?.nome || '')}">
                </div>

                <div class="form-group">
                    <label for="loginEmail">E-mail</label>
                    <input id="loginEmail" type="email" required placeholder="seuemail@email.com"
                           value="${escaparHtml(usuarioLogado?.email || '')}">
                </div>

                <div class="form-group">
                    <label for="loginSenha">Senha</label>
                    <input id="loginSenha" type="password" required minlength="4"
                           placeholder="Mínimo de 4 caracteres">
                </div>

                <button type="submit" class="button button-primary">Entrar</button>

                <p class="form-note">
                    Acesse sua conta para acompanhar e concluir suas compras.
                    A senha não é armazenada.
                </p>
            </form>

            ${estaLogado() ? `
                <p class="form-note">
                    Você já está conectado.
                    <a class="logout-link" href="#sair">Sair da conta</a>
                </p>
            ` : ''}
        </section>
    `;

    document.getElementById('loginForm').addEventListener('submit', evento => {
        evento.preventDefault();

        entrar(
            document.getElementById('loginNome').value.trim(),
            document.getElementById('loginEmail').value.trim().toLowerCase()
        );

        atualizarCabecalho();
        continuarAposLogin();
    });
}

/* Paginas institucionais */

function paginaSobre() {
    app.innerHTML = `
        <section class="page-container">
            <div class="breadcrumb">
                <a href="#home">Início</a> / Sobre a loja
            </div>

            <span class="section-label">UNLOCKED GAME SYSTEMS</span>

            <h1 class="page-title">Sobre a loja</h1>

            <p class="page-description">
                A Unlocked Game Systems é uma loja especializada em jogos
                para PlayStation, criada para aproximar os jogadores de
                grandes experiências por preços mais acessíveis.
            </p>

            <div class="about-content">
                <h2>Mais jogos, mais diversão</h2>
                <p>
                    Nosso objetivo é reunir títulos de diferentes gerações
                    do PlayStation, dos clássicos do PS2 aos lançamentos
                    do PS5, oferecendo uma forma simples e prática de
                    encontrar seu próximo jogo.
                </p>

                <h2>Uma experiência simples</h2>
                <p>
                    Organizamos os jogos por console e geração para
                    facilitar sua busca. Assim, você pode explorar o
                    catálogo, conhecer os detalhes de cada título e
                    montar seu carrinho com tranquilidade.
                </p>

                <h2>O que nos move</h2>
                <p>
                    Acreditamos que jogar deve ser acessível. Por isso,
                    buscamos oferecer variedade, preços competitivos
                    e ofertas especiais para que mais pessoas possam
                    aproveitar o universo PlayStation.
                </p>
            </div>

            <a href="#home" class="button button-primary">Explorar a loja</a>
        </section>
    `;
}

function paginaContato() {
    app.innerHTML = `
        <section class="page-container">
            <div class="breadcrumb">
                <a href="#home">Início</a> / Contato
            </div>

            <h1 class="page-title">Contato</h1>

            <p class="page-description">
                Entre em contato com a Unlocked Game Systems para tirar
                dúvidas sobre nossos produtos e pedidos.
            </p>

            <div class="about-content">
                <h2>Atendimento</h2>
                <p>E-mail: contato@unlockedgames.example</p>
                <p>Horário: segunda a sexta, das 9h às 18h</p>
                <p>Os dados de contato são fictícios, apenas para esta demonstração.</p>
            </div>

            <a href="#home" class="button button-primary">Voltar ao início</a>
        </section>
    `;
}

function paginaErro() {
    app.innerHTML = `
        <section class="page-container empty-state">
            <h2>Página não encontrada</h2>
            <p>Não conseguimos encontrar o conteúdo solicitado.</p>
            <a href="#home" class="button button-primary">Voltar ao início</a>
        </section>
    `;
}
