/* pagamento.js
   Simulacao das formas de pagamento do checkout:
   PIX, cartao de debito e cartao de credito (com parcelas).
   Nenhum dado e enviado ou salvo: tudo e apenas visual. */

const MAXIMO_PARCELAS = 6;
const CODIGO_PIX_FICTICIO = 'PIX-FICTICIO-UNLOCKED-GAME-SYSTEMS-0001';

// Campos do cartao que so devem ser validados quando
// o cliente escolhe debito ou credito.
const CAMPOS_CARTAO = ['cartaoNumero', 'cartaoNome', 'cartaoValidade', 'cartaoCvv'];

/* HTML */

// Desenha um "QR Code" ficticio em SVG (apenas ilustrativo).
function gerarQrFicticio() {
    const tamanho = 25;
    const celula = 6;
    const origensMarcadores = [[0, 0], [tamanho - 7, 0], [0, tamanho - 7]];
    let semente = 7;
    let quadrados = '';

    const aleatorio = () => {
        semente = (semente * 16807) % 2147483647;
        return semente / 2147483647;
    };

    // Retorna true, false ou null (null = nao e area de marcador).
    const marcador = (x, y) => {
        for (const [origemX, origemY] of origensMarcadores) {
            const lx = x - origemX;
            const ly = y - origemY;

            if (lx >= 0 && lx <= 6 && ly >= 0 && ly <= 6) {
                const borda = lx === 0 || ly === 0 || lx === 6 || ly === 6;
                const centro = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;

                return borda || centro;
            }

            if (lx >= -1 && lx <= 7 && ly >= -1 && ly <= 7) return false;
        }

        return null;
    };

    for (let y = 0; y < tamanho; y++) {
        for (let x = 0; x < tamanho; x++) {
            const fixo = marcador(x, y);
            const preenchido = fixo === null ? aleatorio() > 0.5 : fixo;

            if (preenchido) {
                quadrados += `<rect x="${x * celula}" y="${y * celula}" width="${celula}" height="${celula}"/>`;
            }
        }
    }

    const lado = tamanho * celula;

    return `
        <svg class="pix-qr" viewBox="0 0 ${lado} ${lado}" role="img"
             aria-label="QR Code fictício de pagamento">
            <rect width="${lado}" height="${lado}" fill="#fff"/>
            <g fill="#260b3b">${quadrados}</g>
        </svg>
    `;
}

function htmlOpcoesParcelas(total) {
    let opcoes = '';

    for (let n = 1; n <= MAXIMO_PARCELAS; n++) {
        opcoes += `<option value="${n}">${n}x de ${formatarPreco(total / n)} sem juros</option>`;
    }

    return opcoes;
}

// Bloco completo de pagamento que e inserido dentro do formulario.
function htmlPagamento(total) {
    return `
        <fieldset class="form-group payment-fieldset">
            <legend>Forma de pagamento</legend>

            <label class="payment-option">
                <input type="radio" name="pagamento" value="PIX" required>
                PIX
            </label>

            <label class="payment-option">
                <input type="radio" name="pagamento" value="Débito">
                Cartão de débito
            </label>

            <label class="payment-option">
                <input type="radio" name="pagamento" value="Crédito">
                Cartão de crédito
            </label>
        </fieldset>

        <div class="payment-panel hidden" id="painelCartao">
            <div class="form-group">
                <label for="cartaoNumero">Número do cartão (fictício)</label>
                <input id="cartaoNumero" inputmode="numeric" autocomplete="off"
                       maxlength="19" placeholder="0000 0000 0000 0000"
                       pattern="\\d{4} \\d{4} \\d{4} \\d{4}"
                       title="Informe 16 números">
            </div>

            <div class="form-group">
                <label for="cartaoNome">Nome impresso no cartão</label>
                <input id="cartaoNome" autocomplete="off" minlength="3"
                       placeholder="NOME SOBRENOME">
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="cartaoValidade">Validade</label>
                    <input id="cartaoValidade" inputmode="numeric" autocomplete="off"
                           maxlength="5" placeholder="MM/AA"
                           pattern="(0[1-9]|1[0-2])/\\d{2}"
                           title="Use o formato MM/AA">
                </div>

                <div class="form-group">
                    <label for="cartaoCvv">CVV</label>
                    <input id="cartaoCvv" inputmode="numeric" autocomplete="off"
                           maxlength="3" placeholder="000"
                           pattern="\\d{3}" title="Informe 3 números">
                </div>
            </div>

            <div class="form-group hidden" id="parcelamentoBox">
                <label for="parcelas">Parcelamento</label>
                <select id="parcelas">${htmlOpcoesParcelas(total)}</select>
            </div>
        </div>

        <div class="payment-panel pix-panel hidden" id="painelPix">
            <p class="form-note">
                Simulação: escaneie o QR Code ou copie o código abaixo.
                Nenhum pagamento real será feito.
            </p>

            ${gerarQrFicticio()}

            <div class="pix-code">
                <input id="codigoPix" readonly value="${CODIGO_PIX_FICTICIO}"
                       aria-label="Código PIX fictício">
                <button type="button" class="button button-light" id="copiarPix">
                    Copiar código
                </button>
            </div>

            <strong>Valor a pagar: ${formatarPreco(total)}</strong>
        </div>
    `;
}

/* Comportamento */

function formaSelecionada(formulario) {
    return formulario.querySelector('[name="pagamento"]:checked')?.value;
}

// Mostra apenas o painel da forma escolhida. Os campos do cartao
// ficam desativados quando nao estao em uso, para nao bloquear o envio.
function atualizarPainelPagamento(formulario) {
    const forma = formaSelecionada(formulario);
    const usaCartao = forma === 'Débito' || forma === 'Crédito';

    formulario.querySelector('#painelCartao').classList.toggle('hidden', !usaCartao);
    formulario.querySelector('#parcelamentoBox').classList.toggle('hidden', forma !== 'Crédito');
    formulario.querySelector('#painelPix').classList.toggle('hidden', forma !== 'PIX');

    CAMPOS_CARTAO.forEach(id => {
        const campo = formulario.querySelector(`#${id}`);

        campo.required = usaCartao;
        campo.disabled = !usaCartao;
    });
}

// Mascaras: formatam o texto enquanto o cliente digita.
function aplicarMascaras(formulario) {
    const somenteNumeros = (campo, limite) =>
        campo.value.replace(/\D/g, '').slice(0, limite);

    formulario.querySelector('#cartaoNumero').addEventListener('input', evento => {
        evento.target.value = somenteNumeros(evento.target, 16)
            .replace(/(\d{4})(?=\d)/g, '$1 ');
    });

    formulario.querySelector('#cartaoValidade').addEventListener('input', evento => {
        evento.target.value = somenteNumeros(evento.target, 4)
            .replace(/(\d{2})(?=\d)/, '$1/');
    });

    formulario.querySelector('#cartaoCvv').addEventListener('input', evento => {
        evento.target.value = somenteNumeros(evento.target, 3);
    });
}

function copiarCodigoPix(formulario) {
    const codigo = formulario.querySelector('#codigoPix').value;

    navigator.clipboard?.writeText(codigo)
        .then(() => mostrarAviso('Código PIX copiado.'))
        .catch(() => mostrarAviso('Não foi possível copiar. Selecione o código manualmente.'));
}

// Liga todos os eventos de pagamento ao formulario do checkout.
function iniciarPagamento(formulario) {
    formulario.querySelectorAll('[name="pagamento"]').forEach(opcao => {
        opcao.addEventListener('change', () => atualizarPainelPagamento(formulario));
    });

    formulario.querySelector('#copiarPix')
        .addEventListener('click', () => copiarCodigoPix(formulario));

    aplicarMascaras(formulario);
    atualizarPainelPagamento(formulario);
}

// Le a escolha do cliente para montar o resumo do pedido.
function lerPagamento(formulario) {
    const forma = formaSelecionada(formulario);
    const numeroCartao = formulario.querySelector('#cartaoNumero').value.replace(/\D/g, '');

    return {
        forma,
        parcelas: forma === 'Crédito' ? Number(formulario.querySelector('#parcelas').value) : 1,
        finalCartao: numeroCartao ? numeroCartao.slice(-4) : null
    };
}
