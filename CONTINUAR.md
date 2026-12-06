# Retomada — Galinheiro (estado em 01/12/2026)

## Frente imediata — 5 pintinhas no Canil 1 (01/12/2026)
- **Caixa telada dentro do Canil 1 (`0,70 m` frente × `1,00 m` fundo × `0,50 m` alt., 12 passos):** spec e decisões físicas completas em **`specs/caixa-canil-1.md`**, guia ilustrado em **`guia-caixa-canil-1.html`**, 3D interativo em **`caixa-canil-1.html`** e renders em `img/caixa-canil-1/01..12.webp` (`node tools/render-caixa-canil-1.mjs`).
  - Fechado com testes reais do Douglas: entra de comprido pelo vão de `74 cm` da grade; solta só as 4 mãos-francesas da frente (pés de `50 cm` não cabiam atrás delas) e mantém as 4 do fundo; montagem deitada de lado no chão; ripa inteira de `50 cm` na quina frontal esquerda; poleiro de madeira crua não tratada (`63 cm`, `15 cm` alt.) instalado antes da tela; **porta sobreposta por fora (`67 × 48 cm`, fresta zero)** com as ferragens compradas (`4 cantoneiras L` nos cantos + `5ª` no pé direito, `2 dobradiças Silvana 1.1/2"`, `ferrolho redondo Silvana 2"`, grampos de cerca); saia externa de `22 cm` e sem tela no piso.
- **Opção anterior (vedar direto os vãos do Canil 1):** **`specs/canil-1-pintinhas.md`**, **`guia-canil-1.html`** e **`canil-1.html`** (preservados sem alteração).
- **Obra completa do galinheiro/solário (abaixo): EM ESPERA.** Foco atual só a caixa das pintinhas. O `V2-OBRA.md`, o guia, o 3D, o `index` e este arquivo estão inconsistentes entre si (3 vs 4 barrotes, R$ 320,90 vs 355,80, pontalete 44 vs 69 cm, poste 2,20 vs 3,00 m) e não têm as decisões de 28–30/11 (tela só 1", porta 1,80 m, estacas 2,50 m, 2 fases); só corrigir quando a obra voltar. Estão modificados sem commit.

## Regras do Douglas
- Resposta curta: conclusão + até ~5 linhas ou uma tabela pequena; detalhe só se ele pedir. Português com acento.
- Texto para copiar (WhatsApp): texto puro, sem blockquote.
- Afirmar só o que foi conferido; pendência numa linha `"não verifiquei"`.
- Madeira tratada nunca em poleiro, ninho ou comedouro.
- Muro do FUNDO é do vizinho: não furar nem apoiar nada. O muro ESQUERDO pode ser furado.
- Sem assinatura de IA em commits.

## Tudo que o Douglas já tem em casa (100% aproveitado e destacado em azul no 3D)
1. **Caibro A (`235 × 5 × 4 cm`):** `194 cm` = poste do fundo da faixa em `(3,50; 0,05)` sobre o contrapiso + `35 cm` = mão-francesa curta travando o topo do poste na viga do fundo.
2. **Caibro B (`235 × 5 × 4 cm`):** `140 cm` (usado **em pé: `5 cm` alt.**) = braço inclinado esquerdo (`x = 1,375`) + `79 cm` = pontalete do fundo na parede C1.
3. **Madeira de `90 × 13,5 × 6 cm`:** aberta ao meio no comprimento (**2 peças de `90 × 6,5 × 6 cm`**):
   - **Metade 1 (`90 cm`):** `71 cm` (emenda da viga da frente `x = 2,83 → 3,54`, 1 cm de folga para a serra) + `18 cm` (pontalete frontal direito sobre as 2 fiadas extras);
   - **Metade 2 (`90 cm`):** `44 cm` (calço frontal do muro esquerdo, `1,30 → 1,74 m`, parafusado na face do muro e passando `~19 cm` acima dele; entalhar onde cruzar a pingadeira) + `37 cm` (pontalete frontal esquerdo sobre 1 fiada extra).
   - *Economia:* **eliminou o 4º Barrote `6 × 6 × 3,00 m` (`-R$ 28,90`)**!
4. **Tábuas de `130 × 15 × 2 cm` e `80 × 11,5 × 2 cm`:** abertas ao meio na largura:
   - `130 × 15 × 2` = **2 montantes verticais da porta (`2 × 130 × 7,5 × 2 cm`)**;
   - `80 × 11,5 × 2` = **2 travessas horizontais da porta (`2 × 80 × 5,7 × 2 cm`)** (a diagonal sai da sobra da tábua `186 × 7 × 1`).
   - *Economia:* **eliminou os 2 sarrafos de pinus da porta (`-R$ 21,00`)**!
5. **4 tábuas de `80 × 7 × 2 cm` + 1 tábua de `186 × 7 × 1 cm`:** 3 tábuas `80 × 7 × 2` espaçadas de `3 cm` = prateleira rígida uniforme (`27 × 80 cm`, espessura `2 cm`) p/ o 3º balde; 4ª tábua de `80` + 2 cortes de `80 cm` da peça `186` = teto inclinado sobre o 3º balde.
6. **Peça de `104,5 × 3,5 × 2 cm`:** 4 suportes de poleiro de `~20 cm` (poleiros de `2 × 1,30 m` improvisados fora do orçamento com madeira não tratada).
7. **Peças de `147 × 3,5 × 2 cm` e `62 × 3 × 2 cm`:** **4 suportes da calha de `~48 cm`** (usados sempre **em pé: `3,5 cm` na vertical**; os 2 das pontas sob a viga da frente e os 2 centrais parafusados na face lateral dos braços inclinados).
8. **14 ripas de `99 × 2,5 × 2 cm`:** 2 ripas = 4 talas de `45 cm` (pré-furadas) para as emendas das vigas (`x = 2,83`); 5 ripas = guias superiores da tela `1/2"`; 2 ripas sobrepostas = montante vertical na parede do Canil 2 (`z = 1,00`); 1 ripa (`2 × 30 cm`) = toco vertical no muro esquerdo (`z = 1,80`); 1 ripa de reserva (a base do patamar, `1,05 m`, sai da barra `Ø 4–6 × 2,20`: 105 + 105 cm); 2 ripas = `6 calços de 28 cm` dos 3 baldes; 1 ripa = travessas da prateleira dos ninhos.
9. **2 canos de `180 cm × Ø 4,5 cm` (azul-claro no 3D):**
   - **Cano 1 (`180 cm`):** tubo vertical de descida da calha em `x = 3,66, z = 1,80` (**elimina a compra do tubo de descida na loja**);
   - **Cano 2 (`151 cm`):** barra inferior pós-porta sobre a mureta direita (`z = 2,93 → 4,44`) (**elimina 1 barra de eucalipto `Ø 4–6 × 2,20 m` na Tapajós: `-R$ 13,90`**).
10. **1 cano de `95 cm × Ø 7,5 cm` (azul-claro no 3D):**
    - **`30 cm`:** dreno da mureta frontal (com retalho de tela `1/2"` na boca contra rato — **elimina a compra do cano `40 mm` na loja**);
    - **`65 cm` restantes:** tubo/bocal acoplado ao comedouro caseiro (**elimina a compra do cano de `100 mm`**).
11. **3 telhas Eternit Tropical 5 mm `1,10 × 1,80 m` (sem amianto, fab. 26/08/2023):** junta com +1 telha comprada e cortada em `60 cm` de largura para cobrir os canis e a faixa lateral das cerâmicas (`x = 2,90 → 3,60`).

## Decisões Estruturais e Medidas Definitivas
- **Planta total (`3,00 × 4,50 m` + faixa `0,70 × 1,10 m`):**
  - Canis (`z = 0 → 1,00 m`, larg. `2,90 m`), com **+1 fiada de tijolo na frente (`+20 cm → 1,40 m`)** e **+2 fiadas na direita do Canil 2 (`+38 cm → 1,58 m`)** (25 tijolos que protegem os ninhos contra chuva lateral e deixam todos os vãos altos `≤ 48 cm`, permitindo cortar a tela `1/2"` ao meio!).
  - **Calçada (`z = 1,00 → 2,00 m`) coberta até a calha:** o beiral fica em `z ≈ 1,80` (calha até `~1,85`). A **guia de meio-tijolo deitado (`~10 cm`) e a lona enrolada** ficam **no prumo da borda de fora da calha**, marcado com o telhado pronto: os **`~80 cm` cobertos** levam `5 cm` de maravalha seca + comedouro/bebedouro/banho de areia, e os **`~15–20 cm` descobertos** ficam em **cimento liso**.
  - **Terra do solário ampliada para `2,50 m` (`z = 2,00 → 4,50 m`):** faixa de brita de `22 cm` (`z = 2,00 → 2,22`) + areia grossa lavada e palha/folhas (`z = 2,22 → 4,50`). Solário total = **`10,15 m²`** (`2,90 × 3,50`) (8 a 12 poedeiras com folga).
- **Topo do solário a `1,63 m` (5 estacas enterradas `57 cm` antes do baldrame!):** passa **livre por baixo da calha (`1,66–1,73 m`)**, sem colisão.
- **Porta `0,80 × 1,30 m` logo após o patamar (`z = 2,09 → 2,89`):** usa a estaca de `z = 2,05` como 1º batente e a estaca grossa de `z = 2,93` como 2º batente.
- **Guia de montagem (`guia-montagem.html` e modo 3D `🪜 Passo a passo`):** removida a antiga Etapa 0 redundante; são **45 passos diretos (1 a 45)** começando na limpeza/marcação da faixa lateral. No 3D há também o botão/camada **`📏 Exibir todas as medidas`**.

## Orçamento Tapajós Madeiras (caiu de R$ 420,40 para R$ 320,90!)
| Item | Qtd | Preço unit. (tabela) | Subtotal |
|---|---|---|---|
| Barrote `6 × 6 cm × 3,00 m` (cotar madeira mista até ~R$ 40; se pinus, passar cupinicida + stain) | **3** | R$ 28,90 | R$ 86,70 |
| Estaca eucalipto tratado `Ø 8–10 cm × 2,20 m` (2 cantos frente + 2º batente porta em `z = 2,93`) | **3** | R$ 33,00 | R$ 99,00 |
| Estaca/barra eucalipto tratado `Ø 4–6 cm × 2,20 m` (1 estaca meio frente + 1 estaca/1º batente porta `z = 2,05` + 1 poste frente da faixa `3,50; 1,40` enterrado `46 cm` + 1 barra topo patamar) | **4** | R$ 13,90 | R$ 55,60 |
| Barra eucalipto tratado `Ø 4–6 cm × 3,00 m` (topo e base da frente + topo esq `2,64 m` + topo dir terra `2,39 m`) | **4** | R$ 19,90 | R$ 79,60 |
| **TOTAL TABELA TAPAJÓS** | — | — | **R$ 320,90** |

## Telas Otimizadas
- **Tela `1/2"` (`1,00 m` alt., fio BWG 22/23 soldada pela internet ou pinteiro `1/2"`; NÃO comprar a `3/4"` de R$ 69/m pois passa camundongo):** **`6 m` comprados (`5,50 m` usados)**: `1,30 + 1,30 m` (2 grades) + `2,90 m` cortados ao meio na largura (`2 tiras de 50 cm × 2,90 m` fecham todos os vãos altos!).
- **Tela hexagonal `1" × 1,50 m` (fio BWG 22, R$ 21,85/m):** **`13 m` comprados (`12,40 m` usados c/ `2,50 m` de terra)**: `3,00 m` (frente) + `2,60 m` (lateral direita sem o vão da porta) + `1,30 m` (folha da porta + retalho lateral de `0,80 × 1,30 m` que vira 4 tiras de `20 × 130 cm` p/ muro esquerdo e beirais) + `2,75 + 2,75 m` (2 panos do teto girados 90° no sentido frente→fundo, emendados sobre o fio central `x = 1,50`).
