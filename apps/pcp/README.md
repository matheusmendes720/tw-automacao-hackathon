# PAUTA · PCP

Base para desenvolver o módulo de Planejamento e Controle da Produção. O escopo está no [documento de requisitos](../../docs/solucao/requisitos-pcp.md).

## Desenvolvimento local

Use Node.js 24 e npm. Execute os comandos a partir da raiz do repositório.

```bash
cd apps/pcp
npm ci
npm run dev
```

Abra o endereço exibido no terminal. O build gera os arquivos em `dist/` e pode ser conferido com `npm run preview`.

## Verificações

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Use `npm run test:watch` durante o desenvolvimento.
