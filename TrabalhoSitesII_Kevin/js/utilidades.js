/* utilidades.js
   Funcoes pequenas usadas por varios arquivos. */

// Converte um numero para o formato de moeda brasileira (R$ 1.234,56).
function formatarPreco(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Troca caracteres especiais por texto seguro antes de colocar
// qualquer dado digitado pelo usuario dentro do HTML.
function escaparHtml(texto) {
    const substituicoes = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };

    return String(texto).replace(/[&<>"']/g, caractere => substituicoes[caractere]);
}

function produtoPorId(id) {
    return produtos.find(produto => produto.id === Number(id));
}

// Mensagem rapida no canto da tela (substitui o alert do navegador).
function mostrarAviso(mensagem) {
    const aviso = document.createElement('div');

    aviso.className = 'toast';
    aviso.setAttribute('role', 'status');
    aviso.textContent = mensagem;

    document.body.appendChild(aviso);

    setTimeout(() => aviso.remove(), 3000);
}
