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

## Cenário de demonstração

A OS-DEMO-01 aguarda o kit e a OS-DEMO-02 tem previsão de 04/01/2027. Na seção **Conferência de insumos**, confirme o kit. A primeira ordem entra na fila e as previsões passam a 05/01 e 06/01. Recarregue a página para repetir o cenário com as mesmas ordens, datas e capacidades fictícias.

Em cada ordem, abra **Ver roteiro** para consultar o modelo, a revisão, os insumos com quantidades e as etapas com tempos de referência e checklist. A OS-DEMO-01 usa a revisão R1, mesmo com a R2 disponível no catálogo simulado.

## Verificações

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Use `npm run test:watch` durante o desenvolvimento.
