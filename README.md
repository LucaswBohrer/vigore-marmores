# Vigore Mármores e Granitos — site conceito (Lucas Bohrer)

Esboço conceito de site vivo para a Vigore Mármores e Granitos (Novo
Hamburgo/RS), criado por **Lucas Bohrer** para avaliação. Uso comercial
somente mediante contrato.

## Stack

Next.js (App Router) + React + TypeScript + Tailwind CSS 4 + Motion.

```bash
npm install
npm run dev     # desenvolvimento
npm run build   # produção
```

## Identidade — "a chapa"

A página é uma chapa de pedra sendo cortada: hero com veios que se desenham
e linha de corte cotada, seções como "Corte 01–05", amostras de material
encostadas como chapas no cavalete e orçamento como ordem de corte que cai
no WhatsApp da casa.

Paleta pelo método @jorgedaweb a partir do dourado real do logo (#C08040):
claro #CF8F4F, escuro #493118; destaque calculado (violeta) descartado com
desvio documentado em `app/globals.css` — destaque é o verde-petróleo real
do logo (#0A3D4A).

## Conteúdo

100% real, pesquisado em 15/12/2026 (ver `../pesquisa.md`): materiais e
entregas nomeados do Instagram @vigoremarmores, endereço e WhatsApp
confirmados em fonte primária. Amostras de pedra são texturas ilustrativas
em CSS, rotuladas como tal — nenhuma foto falsa. Sem preços inventados.

## Marca d'água — mapa de remoção

Somente após contrato e entrada confirmada:

1. `components/Watermark.tsx` — canvas runtime + console (remover o
   componente e o uso em `app/layout.tsx`).
2. `app/layout.tsx` — meta `authors`/`creator`/`copyright`.
3. `components/FaqFooter.tsx` — selo "ESBOÇO CONCEITO · LUCAS BOHRER" e
   linha de copyright do rodapé.
4. `LICENSE` — substituir pela licença do contrato.
5. Este README — atualizar autoria e status.
