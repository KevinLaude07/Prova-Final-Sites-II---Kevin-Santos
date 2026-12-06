/* dados.js
   Catalogo de produtos da loja.
   Cada produto possui: id, nome, categoria, tipo, preco,
   vendas, imagem e descricao.

   categoria: PS5, PS4, PS3, PS2 ou Controles
   tipo:      "console", "jogo" ou "acessorio"
   (somente "jogo" conta para o desconto de 15%) */

const produtos = [
    {
        id: 1,
        nome: "PlayStation 5 Slim",
        categoria: "PS5",
        tipo: "console",
        preco: 3499.9,
        vendas: 128,
        imagem: "https://images.pexels.com/photos/38413087/pexels-photo-38413087.jpeg",
        descricao: "Console PlayStation 5 Slim. Uma experiência de nova geração com gráficos e desempenho incríveis."
    },
    {
        id: 2,
        nome: "PlayStation 4 Slim",
        categoria: "PS4",
        tipo: "console",
        preco: 1699.9,
        vendas: 245,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc0d6DHfKhxH2unu-sGA6xCY_geOYiw3LBFcU9cbovyQ&s=10",
        descricao: "Console PlayStation 4 Slim. Aproveite uma enorme biblioteca de jogos."
    },
    {
        id: 3,
        nome: "PlayStation 3",
        categoria: "PS3",
        tipo: "console",
        preco: 799.9,
        vendas: 189,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCSzU0ud9aCGEImPVLTWkRXh6dh2bTNU94OgVMLnYLIA&s=10",
        descricao: "Console PlayStation 3. Reviva grandes clássicos da história dos games."
    },
    {
        id: 4,
        nome: "Grand Theft Auto: San Andreas",
        categoria: "PS2",
        tipo: "jogo",
        preco: 59.9,
        vendas: 81,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN9-dOUE6OkwkM0TxjAogLlaO44qxPl2Rq0QzUUx48V5zUQOh4JB5YxEA&s=10",
        descricao: "Explore San Andreas em um dos maiores clássicos de mundo aberto."
    },
    {
        id: 5,
        nome: "God of War",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 88,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGpteB8HSjTgdTsQKc96p7XkZdFRl3GK2Eo_5hDKexBA&s=10",
        descricao: "Kratos enfrenta criaturas e deuses da mitologia grega."
    },
    {
        id: 6,
        nome: "God of War II",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 95,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTB4OJ3faFZdiNLndgGHhyNc4ISwsUWW3m1bcBhQUFXw&s=10",
        descricao: "A continuação épica da jornada de Kratos."
    },
    {
        id: 7,
        nome: "Shadow of the Colossus",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 102,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA58FyAXi6pEOQKMblh1kV-MFUNMsf4tURTf5C2doEfQ&s=10",
        descricao: "Enfrente colossos gigantes em uma aventura inesquecível."
    },
    {
        id: 8,
        nome: "Resident Evil 4",
        categoria: "PS2",
        tipo: "jogo",
        preco: 59.9,
        vendas: 109,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj4vJMcOvWIdfBlbztXIQoL_S7Aa81bQsxuYO9p2bqAw&s=10",
        descricao: "Leon Kennedy parte em uma missão de resgate cheia de perigos."
    },
    {
        id: 9,
        nome: "Metal Gear Solid 3: Snake Eater",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 116,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShU696DEICv443_zj17HLOOQbh0E9l2kHs4QEF2O1pOA&s=10",
        descricao: "Uma missão de espionagem ambientada na Guerra Fria."
    },
    {
        id: 10,
        nome: "Final Fantasy X",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 123,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvUc2YRZQANd3LfMqrhWvKM4mVkCpiWmU1xxdFBGp4PA&s=10",
        descricao: "Acompanhe Tidus e Yuna em uma jornada fantástica."
    },
    {
        id: 11,
        nome: "Kingdom Hearts",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 130,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScl28DCIz-Rfg7NzHDdEM02Pj_CGVzu-vph-7jQRtiNg&s=10",
        descricao: "Personagens da Disney e da Square Enix se encontram em uma aventura."
    },
    {
        id: 12,
        nome: "Need for Speed: Most Wanted",
        categoria: "PS2",
        tipo: "jogo",
        preco: 54.9,
        vendas: 137,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnMq0ZX6lAQOIGXQnu6tWd7ZpWjMwYBJ0R5SQWOSsJ-A&s=10",
        descricao: "Fuja da polícia e conquiste o topo da lista de procurados."
    },
    {
        id: 13,
        nome: "Burnout 3: Takedown",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 144,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6ohp_1KwxDCe3r--0F62QB9xV7eERZPmmDY3Fnmgfyg&s=10",
        descricao: "Corridas intensas com colisões espetaculares."
    },
    {
        id: 14,
        nome: "Gran Turismo 4",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 151,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAWLbfw-5TpA4XRpfK01xTPuJkBi6a_vlkUbTC4u9wmg&s=10",
        descricao: "Uma grande seleção de carros e pistas para os fãs de corrida."
    },
    {
        id: 15,
        nome: "Tekken 5",
        categoria: "PS2",
        tipo: "jogo",
        preco: 49.9,
        vendas: 158,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxDbOW0Q-iwfitZUjbt-XenirBULNONC1VHuRNIMcH1A&s=10",
        descricao: "Combates clássicos com personagens marcantes."
    },
    {
        id: 16,
        nome: "The Last of Us",
        categoria: "PS3",
        tipo: "jogo",
        preco: 79.9,
        vendas: 165,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnByp81i_3-oN3vnSPcCsX2DfbeINaF7R3SVdzxvIcew&s=10",
        descricao: "Joel e Ellie atravessam um mundo devastado por uma infecção."
    },
    {
        id: 17,
        nome: "Uncharted 2: Among Thieves",
        categoria: "PS3",
        tipo: "jogo",
        preco: 69.9,
        vendas: 172,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGdll0i6XK85Fn_Av_4jx5YSggRVMj7fsLM0CnY_mYzw&s",
        descricao: "Nathan Drake parte em busca de uma cidade perdida."
    },
    {
        id: 18,
        nome: "Uncharted 3: Drake’s Deception",
        categoria: "PS3",
        tipo: "jogo",
        preco: 69.9,
        vendas: 179,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwUDvlWSYG-Mjd_pM-7e6sYUlBGpdKDh9cFpbjszX1ew&s=10",
        descricao: "Uma aventura cinematográfica pelo deserto e por cidades históricas."
    },
    {
        id: 19,
        nome: "God of War III",
        categoria: "PS3",
        tipo: "jogo",
        preco: 69.9,
        vendas: 186,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUU-A7Dl2f9QCT8uydLupd9N7rCM96Ldq-hXUpR5g1AQ&s=10",
        descricao: "Kratos enfrenta os deuses do Olimpo em uma batalha grandiosa."
    },
    {
        id: 20,
        nome: "Gran Turismo 6",
        categoria: "PS3",
        tipo: "jogo",
        preco: 69.9,
        vendas: 193,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpkF35Y6u7bHUWmP7OJZWFW0d7RwxyrfOfB2ybgUchUQ&s=10",
        descricao: "Uma experiência de corrida com centenas de veículos."
    },
    {
        id: 21,
        nome: "Red Dead Redemption",
        categoria: "PS3",
        tipo: "jogo",
        preco: 89.9,
        vendas: 200,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0XSFLkh_p7NgLeZ9zowqcrQiFZesWwPa6LGx2JWmzog&s=10",
        descricao: "John Marston encara seu passado no Velho Oeste."
    },
    {
        id: 22,
        nome: "Grand Theft Auto V",
        categoria: "PS3",
        tipo: "jogo",
        preco: 89.9,
        vendas: 207,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVSI9sALuR3IwxiJWpPU4Mgq9g-N_CGdlZX6SUPWo0ZQ&s=10",
        descricao: "Três protagonistas vivem histórias conectadas em Los Santos."
    },
    {
        id: 23,
        nome: "Metal Gear Solid 4: Guns of the Patriots",
        categoria: "PS3",
        tipo: "jogo",
        preco: 69.9,
        vendas: 214,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyBvzndipEZB5kgIrK3CM8-k4jRe0QsIEil5xt1HDylw&s=10",
        descricao: "Solid Snake encara sua última missão."
    },
    {
        id: 24,
        nome: "Demon’s Souls",
        categoria: "PS3",
        tipo: "jogo",
        preco: 69.9,
        vendas: 221,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSm73G6DjWRtSo0ndAemhs_u-nEZdFHmKhdX6JfKSJew&s=10",
        descricao: "Enfrente desafios intensos no reino de Boletaria."
    },
    {
        id: 25,
        nome: "LittleBigPlanet",
        categoria: "PS3",
        tipo: "jogo",
        preco: 59.9,
        vendas: 228,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaA3rGAHTfL1uuB-ogMtdYuNwN5PHCS2OfO2r4JthSIQ&s=10",
        descricao: "Crie fases e explore mundos cheios de criatividade."
    },
    {
        id: 26,
        nome: "inFAMOUS",
        categoria: "PS3",
        tipo: "jogo",
        preco: 59.9,
        vendas: 235,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp4Zmt-qTV-Z70_k4X-4WRQ1GaFJqzWg6854Zy978Apw&s=10",
        descricao: "Controle poderes elétricos em uma cidade em crise."
    },
    {
        id: 27,
        nome: "inFAMOUS 2",
        categoria: "PS3",
        tipo: "jogo",
        preco: 59.9,
        vendas: 242,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRldQDJzksTQtB1z0m7q86SjTTnBSZdhSWKmm1hCflIOA&s=10",
        descricao: "Cole MacGrath precisa decidir o destino de New Marais."
    },
    {
        id: 28,
        nome: "God of War (2018)",
        categoria: "PS4",
        tipo: "jogo",
        preco: 119.9,
        vendas: 249,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB5R1afi4e1usY-1P-UtjPJSW2smNKeGjlp2ojoqbGyA&s=10",
        descricao: "Kratos e Atreus viajam pelos reinos da mitologia nórdica."
    },
    {
        id: 29,
        nome: "Marvel’s Spider-Man",
        categoria: "PS4",
        tipo: "jogo",
        preco: 119.9,
        vendas: 256,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsc9cccZs0b7jN2xwUL7MLcGP9vef_NUuZtjyWxZZk0A&s=10",
        descricao: "Proteja Nova York como Peter Parker."
    },
    {
        id: 30,
        nome: "The Last of Us Part II",
        categoria: "PS4",
        tipo: "jogo",
        preco: 149.9,
        vendas: 263,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAxg61bMx6Tn-bPT48rNDtjFQUyTf42d-3mGycNe2PAg&s=10",
        descricao: "Uma história intensa de sobrevivência e vingança."
    },
    {
        id: 31,
        nome: "Ghost of Tsushima",
        categoria: "PS4",
        tipo: "jogo",
        preco: 149.9,
        vendas: 270,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-U8EK4OsAQXbN0ZBGTmMXBWg_fuzY6Fs7MxUwypSYvg&s=10",
        descricao: "Torne-se um samurai na defesa da ilha de Tsushima."
    },
    {
        id: 32,
        nome: "Horizon Zero Dawn",
        categoria: "PS4",
        tipo: "jogo",
        preco: 99.9,
        vendas: 277,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbsyL8Zb5QavXAgMwK-B9L8-bsRqVSdB8xcyFPNIaoUg&s=10",
        descricao: "Descubra um mundo dominado por máquinas."
    },
    {
        id: 33,
        nome: "Uncharted 4: A Thief’s End",
        categoria: "PS4",
        tipo: "jogo",
        preco: 119.9,
        vendas: 284,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1RmXp8GBDS_6Pet51iO58_LHHt4c4a0CBF7RpAd9CUg&s=10",
        descricao: "Nathan Drake retorna para sua última grande aventura."
    },
    {
        id: 34,
        nome: "Horizon Forbidden West",
        categoria: "PS4",
        tipo: "jogo",
        preco: 169.9,
        vendas: 291,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRmUdNQEaDh66z4g1pfyH8E6V98CAIt6dXOUq04Sy1vw&s=10",
        descricao: "Aloy explora novas regiões em um mundo ameaçado."
    },
    {
        id: 35,
        nome: "Days Gone",
        categoria: "PS4",
        tipo: "jogo",
        preco: 99.9,
        vendas: 298,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6qQ5CriAJxPA2dKMy98P-nPKiwH27roQrOywK7EwHRA&s=10",
        descricao: "Sobreviva em estradas perigosas tomadas por infectados."
    },
    {
        id: 36,
        nome: "Bloodborne: The Old Hunters",
        categoria: "PS4",
        tipo: "jogo",
        preco: 59.9,
        vendas: 305,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRezBrl95NVPLLcyx-Psbf7EsCQnd4TL6pegvaKaSRRZw&s=10",
        descricao: "Expansão com novas áreas, armas e desafios."
    },
    {
        id: 37,
        nome: "Persona 5",
        categoria: "PS4",
        tipo: "jogo",
        preco: 99.9,
        vendas: 312,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAQFG4OUHBtXFT-vi5bR93vaG-6OAY7LKEOCjWPmrsaA&s=10",
        descricao: "Viva uma aventura de RPG sobre rebeldia e amizade."
    },
    {
        id: 38,
        nome: "Final Fantasy VII Remake",
        categoria: "PS4",
        tipo: "jogo",
        preco: 149.9,
        vendas: 319,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ4HFElWgm6mLgy8S2caKaa9_i07EWwqux4vzCwfrBtQ&s=10",
        descricao: "Reviva a primeira parte da jornada de Cloud em Midgar."
    },
    {
        id: 39,
        nome: "Resident Evil 2",
        categoria: "PS4",
        tipo: "jogo",
        preco: 119.9,
        vendas: 326,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYVyrsVnfnAaf2hSbH0IOW6V8rWDb6yrhn82MDwsLx1A&s=10",
        descricao: "O clássico de terror retorna em uma nova versão."
    },
    {
        id: 40,
        nome: "Grand Theft Auto VI",
        categoria: "PS5",
        tipo: "jogo",
        preco: 599.9,
        vendas: 333,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY5_3Bo9sAhk_JxW9gSX03K0MwjYwu8y3XX2aogHuWuw&s=10",
        descricao: "Lucia Caminos e Jason Duval em uma vida de crimes, conflitos e escolhas com consequências."
    },
    {
        id: 41,
        nome: "Marvel’s Spider-Man 2",
        categoria: "PS5",
        tipo: "jogo",
        preco: 249.9,
        vendas: 340,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvnJ42gKhvQR0Qq6uzOyAfgvWrk_nwRrZNuYZAi6GoVA&s=10",
        descricao: "Peter Parker e Miles Morales enfrentam novas ameaças em Nova York."
    },
    {
        id: 42,
        nome: "Astro Bot",
        categoria: "PS5",
        tipo: "jogo",
        preco: 249.9,
        vendas: 347,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKL_SPHY8gX9NPmAffleHzrKsiZlvknKml4JqHySktFw&s=10",
        descricao: "Explore mundos criativos em uma aventura de plataforma."
    },
    {
        id: 43,
        nome: "Demon’s Souls (Remake)",
        categoria: "PS5",
        tipo: "jogo",
        preco: 199.9,
        vendas: 354,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY1MEbPRbYn0BX2v2LztJZrRt5coeLJcc-xRE0NttiUg&s=10",
        descricao: "O clássico desafiador retorna reconstruído para PS5."
    },
    {
        id: 44,
        nome: "Returnal",
        categoria: "PS5",
        tipo: "jogo",
        preco: 179.9,
        vendas: 361,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0wg2B0z5_XhIuOxj-xDYcuD2Xh3DcCwWcPjZOsVZzQ&s=10",
        descricao: "Enfrente um ciclo misterioso em um planeta alienígena."
    },
    {
        id: 45,
        nome: "Ratchet & Clank: Rift Apart",
        categoria: "PS5",
        tipo: "jogo",
        preco: 229.9,
        vendas: 368,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReVKPyYeOpFvDi0dt2MQKsWy3dlNAhZ-vO7yhczJseuA&s=10",
        descricao: "Viaje entre dimensões com Ratchet e Rivet."
    },
    {
        id: 46,
        nome: "Final Fantasy XVI",
        categoria: "PS5",
        tipo: "jogo",
        preco: 249.9,
        vendas: 375,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPbUw4ljrL6VRo3VQ6A0NQxp1qDOHeOjpKc9IqOrZcag&s=10",
        descricao: "Uma fantasia épica de cristais, reinos e invocações."
    },
    {
        id: 47,
        nome: "Final Fantasy VII Rebirth",
        categoria: "PS5",
        tipo: "jogo",
        preco: 299.9,
        vendas: 382,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWxSaVkCN1RPZiHxbjCXt5BSDBzn8T85EghcnHUu5u2g&s=10",
        descricao: "Continue a jornada de Cloud para além de Midgar."
    },
    {
        id: 48,
        nome: "Horizon Forbidden West Complete Edition",
        categoria: "PS5",
        tipo: "jogo",
        preco: 249.9,
        vendas: 389,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3kJtjAchRNOc1qjzk8p_qg02IHX7-E6NmYEFzH3tHIA&s=10",
        descricao: "A aventura de Aloy com conteúdo adicional."
    },
    {
        id: 49,
        nome: "God of War Ragnarök",
        categoria: "PS5",
        tipo: "jogo",
        preco: 249.9,
        vendas: 396,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6toXKjfzKCpPjprkD8gXDiMhfWSzDsZ9ZVYd9X8dMvA&s=10",
        descricao: "Kratos e Atreus enfrentam os eventos do Ragnarök."
    },
    {
        id: 50,
        nome: "Gran Turismo 7",
        categoria: "PS5",
        tipo: "jogo",
        preco: 249.9,
        vendas: 403,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgsapk2-JLtrCeiekqrT2av0ql3Jly8rtV-s0y5w786A&s=10",
        descricao: "Uma experiência automobilística para fãs de carros."
    },
    {
        id: 51,
        nome: "The Last of Us Part I",
        categoria: "PS5",
        tipo: "jogo",
        preco: 249.9,
        vendas: 410,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUGAiwXRSJsx3RroagBzA_mkNMLDEzzLqOI72PzOd6ig&s=10",
        descricao: "A história de Joel e Ellie refeita para nova geração."
    },
    {
        id: 52,
        nome: "Controle DualSense PS5",
        categoria: "Controles",
        tipo: "acessorio",
        preco: 399.9,
        vendas: 310,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT62nZm0serFKWZe0dqmmMjqTtsE86ozklwTEh54xXOZA&s=10",
        descricao: "Controle sem fio DualSense para PlayStation 5, com resposta tátil e gatilhos adaptáveis."
    },
    {
        id: 53,
        nome: "Controle DualShock 4 PS4",
        categoria: "Controles",
        tipo: "acessorio",
        preco: 249.9,
        vendas: 280,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJmsKApuUiU5OgCFnlckjXVCTRvX-usOoWeJgpumEdXw&s=10",
        descricao: "Controle sem fio DualShock 4 para PlayStation 4."
    },
    {
        id: 54,
        nome: "Controle DualShock 3 PS3",
        categoria: "Controles",
        tipo: "acessorio",
        preco: 149.9,
        vendas: 190,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4vxQmu8GtWuUb5a9iWPvF5UNaHySwkTFSA7NvIlXIBQ&s=10",
        descricao: "Controle sem fio DualShock 3 para PlayStation 3."
    },
    {
        id: 55,
        nome: "Controle PlayStation 2",
        categoria: "Controles",
        tipo: "acessorio",
        preco: 79.9,
        vendas: 160,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUr-LR1cNdDSioceIT80y83g6SNFWiWTn98vN7WXIxCQ&s=10",
        descricao: "Controle com fio compatível com PlayStation 2."
    },
    {
        id: 56,
        nome: "Controle Universal Multiplataforma",
        categoria: "Controles",
        tipo: "acessorio",
        preco: 189.9,
        vendas: 220,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxkoM6ehIPKro8inXY32D_iL9X2VYyxFVOJb8nJuuvSg&s=10",
        descricao: "Controle universal para diferentes plataformas. A compatibilidade depende do modelo, conexão e adaptador utilizado."
    }
];
