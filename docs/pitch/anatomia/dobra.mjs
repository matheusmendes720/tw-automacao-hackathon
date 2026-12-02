/**
 * dobra.mjs - a geometria das portas que dobram.
 *
 * A folha da porta e um prisma rodada em torno do eixo da dobradica; a
 * manopla que viaja com a folha e um solido no mesmo referencial. Este
 * modulo e a unica fonte dessa geometria: o gerador usa-a para o desenho
 * estatico e a pagina usa-a (com o codigo sourado) para redesenhar a
 * folha a cada quadro da animacao. O desenho e a animacao nao podem
 * discordar, por isso nao ha duas implementacoes.
 *
 * O angulo e dado em radianos e mede a abertura da folha em relacao ao
 * plano do aro: 0 e a porta fechada, o angulo maximo e a porta aberta.
 */

import { arcOf, frameOf, lineSvg, prismOf, solidOf, solidSvg } from "./tw-kit.mjs";

/** O referencial da dobradica: eixo vertical, direcao da folha e normal. */
export function referencial(cfg, angulo) {
  const dir = [Math.cos(angulo), Math.sin(angulo)];
  const normal = [-Math.sin(angulo), Math.cos(angulo)];
  return frameOf([cfg.eixo[0], cfg.eixo[1], cfg.z0 ?? 0], [0, 0, 1], [dir[0], dir[1], 0], [normal[0], normal[1], 0]);
}

/** O perfil da folha, no referencial da dobradica. */
export function perfilFolha(cfg) {
  return [
    [cfg.dafolga, 0],
    [cfg.dafolga, cfg.espessura],
    [cfg.dafolga + cfg.comprimento, cfg.espessura],
    [cfg.dafolga + cfg.comprimento, 0],
  ];
}

/** O referencial da manopla: no eixo da dobradica, a_normal da folha. */
export function referencialMacaco(cfg, angulo) {
  const dir = [Math.cos(angulo), Math.sin(angulo)];
  const normal = [-Math.sin(angulo), Math.cos(angulo)];
  const base = [
    cfg.eixo[0] + dir[0] * cfg.distancia + normal[0] * (cfg.espessura + cfg.salto),
    cfg.eixo[1] + dir[1] * cfg.distancia + normal[1] * (cfg.espessura + cfg.salto),
  ];
  return frameOf([base[0], base[1], cfg.alturaMacaco], [normal[0], normal[1], 0], [dir[0], dir[1], 0], [0, 0, 1]);
}

/**
 * A folha da porta: chapa de `cfg.espessura` e `cfg.comprimento`, varrida do
 * eixo da dobradica ate `cfg.altura`.
 */
export function folha(cfg, angulo) {
  const F = referencial(cfg, angulo);
  return solidSvg(prismOf(F, perfilFolha(cfg), 0, cfg.altura, cfg.P), { tone: cfg.tone ?? "hi" });
}

/**
 * A manopla rotativa: um solido que sai da face de fora da folha, com a
 * ponta arredondada.
 */
export function macaco(cfg, angulo) {
  const F = referencialMacaco(cfg, angulo);
  const perfil = [[0, cfg.raioMacaco], [cfg.comprimentoMacaco, cfg.raioMacaco]];
  return solidSvg(solidOf(perfil, F, cfg.P, { smooth: true }), { tone: cfg.tone ?? "hi" })
    + lineSvg(arcOf(F, cfg.comprimentoMacaco, cfg.raioMacaco, cfg.P, { slope: 0 }), { tone: "lo" });
}

/** O desenho de uma peca que dobra, no angulo pedido. */
export function peca(cfg, tipo, angulo) {
  return tipo === "macaco" ? macaco(cfg, angulo) : folha(cfg, angulo);
}
