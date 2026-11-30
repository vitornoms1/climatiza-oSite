# Auralis Clima — modelo de site de climatização

Modelo genérico em Next.js. A marca, os números e os depoimentos são fictícios. O formulário funciona em modo demonstração até que um número seja definido em `lib/brand.ts`.

Animações próprias em `components/fx/` e `app/fx.css`.

O topo (`components/fx/sky-hero.tsx`) é inspirado no prompt Zênite da Code Makers e usa as nuvens do pacote de apoio (`public/zenite/`). Confirme os termos de uso antes de vender.

## Executar localmente

Requer Node.js 22.13 ou superior.

```bash
npm ci
npm run dev
```

Acesse `http://localhost:3000`.

## Antes de publicar

- Troque o nome em `lib/brand.ts` e busque por “Auralis” nos demais arquivos. Substitua os números e depoimentos de exemplo por dados reais.
- Atualize textos, serviços, área atendida, horário e imagens conforme o negócio.
- Configure canais de contato reais e revise cada chamada para ação.
- Atualize os metadados em `app/layout.tsx` e o manifesto em `app/manifest.ts`. O template vem com `robots.index: false`.
- Remova as orientações de demonstração após personalizar o site.

## Verificação

```bash
npm run lint
npm run build
```
