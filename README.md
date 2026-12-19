# Os Melhores do Ano 2026 — Confra dos Amigos

Site estático (React + Vite + TypeScript + Tailwind CSS v4) com a cerimônia de premiação do grupo: cada categoria abre com o título e revela o 3º, o 2º e o 1º lugar conforme a pessoa rola a página (scroll nativo, sem botões).

## Executar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção em dist/
npm run preview  # testar o build
```

## Atualizar votos ou adicionar categorias

Tudo fica em `src/data/categories.ts`. Para atualizar, edite os números em `votes`. Para criar uma categoria, adicione um objeto à lista:

```ts
{ id: 'nova', title: 'Título da categoria', icon: 'crown', totalVotes: 8, votes: { Aninha: 3, Gio: 5 } }
```

Posições, empates (1º, 1º, 3º), pódio (só posições 1 a 3, sem quem tem 0 voto) e o número de etapas de revelação são calculados sozinhos em `src/lib/ranking.ts`. Nenhum componente precisa mudar. O console avisa se a soma dos votos for diferente de `totalVotes`.

## Fotos e textos dos participantes

Coloque as fotos em `public/participantes/` e preencha `photo` (ex.: `"/participantes/aninha.jpg"`) e, se quiser, `caption` em `src/data/participants.ts`.

## Publicar na Vercel

1. Em vercel.com, clique em **Add New → Project** e importe este repositório do GitHub.
2. A Vercel detecta Vite sozinha (build: `npm run build`, saída: `dist`). Não precisa de variáveis de ambiente.
3. Clique em **Deploy**. Cada `git push` na branch principal publica de novo.

## Estrutura

- `public/capa.jpg`: capa original, exibida inteira e sem recorte.
- `src/App.tsx`: calcula, a cada rolagem, categoria ativa, progresso e etapa revelada.
- `src/components/`: `Episode.tsx` (abertura, revelação e fim de cada categoria), `Sections.tsx` (capa, participantes, índice, encerramento, cabeçalho de progresso) e `ui.tsx` (luzes, estrelas, confete).
- `prefers-reduced-motion` é respeitado em `src/index.css`.
