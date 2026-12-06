# Unlocked Game Systems

Loja virtual de jogos, consoles e controles PlayStation (PS5, PS4, PS3 e PS2), desenvolvida como atividade avaliativa de Criação de Sites com **HTML, CSS e JavaScript puros** (sem frameworks e sem servidor).

O projeto é uma simulação: nenhum pagamento é real e nenhum dado é enviado para fora do navegador.

## Como executar

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` no navegador.

Não é preciso instalar nada. Para ver as imagens dos produtos é necessário estar conectado à internet.

## Estrutura do projeto

```
Loja_Unlocked/
├── index.html          Estrutura da página, cabeçalho, página inicial e rodapé
├── css/
│   └── style.css       Todo o visual e a responsividade
├── js/
│   ├── dados.js        Catálogo com os 56 produtos
│   ├── utilidades.js   Funções pequenas (formatar preço, escapar HTML, aviso na tela)
│   ├── estado.js       Usuário, carrinho (localStorage) e cálculo de total e desconto
│   ├── pagamento.js    Simulação de PIX, débito e crédito com parcelamento
│   ├── paginas.js      Monta o HTML de cada tela
│   └── main.js         Rotas, cliques, pesquisa, menu mobile e inicialização
└── assets/             Imagens locais (ex.: logo.png)
```

Os scripts são carregados nesta ordem (veja o final do `index.html`), porque cada um usa funções dos anteriores: `dados`, `utilidades`, `estado`, `pagamento`, `paginas`, `main`.

## Como a navegação funciona

O site é de página única. O endereço depois do `#` define qual tela aparece, e o `main.js` faz essa escolha:

| Endereço | Tela |
|---|---|
| `#home` | Página inicial |
| `#plataforma/PS5` (ou PS4, PS3, PS2) | Jogos da geração |
| `#categoria/Controles` ou `#categoria/Ofertas` | Categorias |
| `#produto/4` | Detalhes do produto |
| `#carrinho` | Carrinho |
| `#checkout` | Finalização do pedido |
| `#login`, `#sair` | Conta |
| `#sobre`, `#contato` | Páginas institucionais |

## Funcionalidades

- Página inicial com banner, categorias e consoles em destaque
- Menu de navegação, pesquisa e ordenação por preço ou mais vendidos
- Produtos com imagem, nome, descrição e preço
- Página de detalhes de cada produto
- Carrinho com alteração de quantidade, remoção e total calculado automaticamente
- Carrinho e login salvos no `localStorage` (permanecem ao recarregar a página)
- Desconto automático de 15% sobre os jogos quando houver 3 ou mais no carrinho (consoles e controles não contam)
- Checkout com dados do cliente e resumo do pedido
- Pagamento simulado:
  - **PIX**: QR Code e código "copia e cola" fictícios
  - **Cartão de débito**: número, nome, validade e CVV (com máscara e validação)
  - **Cartão de crédito**: mesmos campos, com parcelamento em até 6x sem juros
- Tela de confirmação com número do pedido, forma de pagamento e itens
- Layout responsivo para desktop e celular, com menu retrátil

## Regras de negócio

- É necessário fazer login (nome, e-mail e uma senha qualquer) para adicionar ao carrinho ou comprar. A senha não é salva.
- Frete grátis para todos os pedidos.
- A página "Ofertas" lista os produtos com preço abaixo de R$ 150,00.

## Observações

- Use apenas dados fictícios nos formulários.
- O `localStorage` é a única "memória" do site: limpar os dados do navegador esvazia o carrinho e desconecta o usuário.
- As imagens dos produtos são carregadas de links externos. Se algum link sair do ar, o site mostra o texto "Imagem indisponível" no lugar.
