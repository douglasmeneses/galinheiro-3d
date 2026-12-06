# Spec: Canil 1 fechado para as pintinhas (30/11/2026)

5 pintinhas de ~3–4 semanas vão morar no Canil 1. A obra do solário fica para depois.
Só o Canil 1 entra: sem solário, sem telhado novo, sem Canil 2 (Canil 2 e muros aparecem só como contexto, cinza claro).

## Geometria (metros; mesmas constantes de `quintal-completo.html`)

Eixos: `x` a partir do muro esquerdo, `z` a partir do muro do fundo, `y` para cima a partir da terra.

- Patamar de cimento em `y = 0,10`; piso do canil `Y_PISO = 0,125`.
- Canil 1: `x 0 → 1,30`, `z 0 → 1,00`. Divisória (parede do Canil 2): `x 1,30 → 1,45`.
- Muro esquerdo (`x < 0`): altura 1,57 m (a 1 m da grade) a 1,62 m; sobe acima da telha. **Pode furar.**
- Muro do fundo (`z < 0`): é do vizinho. **Não furar nem apoiar nada nele.**
- Grade de ferro existente na frente (`z = 1,00`), `x 0 → 1,30`, altura ~0,98 m, dobradiça e ferrolho; copiar a função `grade()` de `quintal-completo.html` (linha ~759).
- Acima da grade: parede/viga de madeira da frente com topo a ~1,26 m (1,16 m acima do patamar).
- Telha velha Eternit ondulada (copiar `criarTelhaVelha()`, linha ~906): `Y_TV_FRENTE = 1,32`, `Y_TV_FUNDO = 1,40`, `z 0 → 1,15`. Mostrar semi-transparente quando precisar ver dentro.
- Vãos entre parede e telha (medidos 19/11): frente 4 cm no vale / 9 cm na crista; esquerda, fundo e divisória ~5 cm (altura da onda).
- Madeira velha embaixo da telha (3 tábuas num canto, viga da frente, ripa do canto) **segura a telha e fica**. Posição exata não medida: desenhar aproximada e com rótulo "fica (segura a telha)".

## O que se acrescenta

| Peça | Medida | Onde |
|---|---|---|
| Tela pinteiro hexagonal 1" (rolo de 1,00 m de altura) | 1,40 × 1,00 m | por dentro da grade, amarrada com arame recozido nº 18 a cada ~15 cm |
| Saco de ráfia ou lona | 1,30 × 0,60 m | metade de baixo da grade, contra vento e chuva |
| Sarrafo 2,5 × 5 cm | 1,30 m | fundo, horizontal a ~1,25 m, de `x = 0` a `1,30`, **afastado ~3 cm do muro do vizinho**, preso só nas pontas (1 bucha 8 mm no muro esquerdo, 1 na divisória) |
| 5 tiras de tela 1" | 15 cm × 1,00 m cada (saem de 0,75 m do rolo) | vãos: frente (1 + 0,30 m, grampo na viga de madeira), esquerda (1,00 m, bucha 8 mm + arruela no muro esquerdo), divisória (1,00 m, bucha 8 mm + arruela), fundo (1 + 0,30 m, grampo no sarrafo). Cada tira fica em pé rente à face de dentro e dobra em cima contra a telha acompanhando as ondas. **Nunca amarrar na borda da telha.** |
| Maravalha | 5–8 cm | piso |
| Comedouro e bebedouro de pintinho | — | sobre 1 tijolo, perto da grade |
| Lâmpada de aquecimento (opcional) | bocal pendurado por arame, 40–50 cm acima da maravalha, ≥ 30 cm de qualquer madeira | canto da divisória; rótulo "só se elas mostrarem frio" |

## Passos (cada um com 1 imagem)

1. Como está hoje: vista geral com medidas (1,30 × 1,00 m, vãos 4–9 cm na frente e ~5 cm nos lados e no fundo).
2. Limpar: tirar folha, poeira e teia; escovar a madeira velha, que fica.
3. Lavar com água sanitária (1 copo por balde de água) e deixar secar.
4. Cortar a tela: 1,40 m para a grade e 0,75 m que vira 5 tiras de 15 × 100 cm.
5. Tela na grade, amarrada com arame nº 18; ráfia na metade de baixo.
6. Sarrafo do fundo entre o muro esquerdo e a divisória, sem tocar o muro do vizinho.
7. Tiras nos 4 vãos (destacar cada uma com cor e rótulo de fixação).
8. Interior: maravalha, comedouro e bebedouro no tijolo, lâmpada opcional.
9. Pronto, à noite: grade fechada no ferrolho, 5 pintinhas dentro.

## Arquivos a criar

- `canil-1.html`: página 3D só do Canil 1 (three 0.160.0 pelo mesmo importmap de `quintal-completo.html`, OrbitControls, rótulos CSS2D). Parâmetros `?passo=N` (1–9; mostra o estado acumulado até N, câmera própria por passo e um título com o texto do passo) e `?render=1` (esconde a UI). Ao terminar de montar a cena, `window.__ready = true`. Cores: o que é novo em laranja/amarelo, o que fica em azul, contexto em cinza.
- `guia-canil-1.html`: passo a passo 1–9 em português, cada passo com título, 2–4 linhas de instrução com medidas e `<img src="img/canil-1/NN.webp">`; no topo, lista de compras da tabela acima; link para `canil-1.html`.
- `tools/render-canil-1.mjs`: cópia de `tools/render-passos.mjs` trocando URL para `canil-1.html`, saída para `img/canil-1/` e passos 1–9.
- Link no `index.html` para os dois.

Não mexer em `quintal-completo.html`, `guia-montagem.html` nem `V2-OBRA.md`.
