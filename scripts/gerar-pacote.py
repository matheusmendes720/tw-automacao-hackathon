#!/usr/bin/env python3
"""Reconstroi o pacote de entrega (docs/prototipo/pacote-artefactos.zip).

O ZIP e a copia do prototipo: uma entrada por artefacto, com o conteudo tal
como o git o guarda. O CI compara byte a byte com o checkout (Linux), por isso
o construtor normaliza CRLF para LF — e o que o filtro de limpeza do git faz
com um ficheiro de texto. Sem essa normalizacao, um clone num Windows com um
ficheiro reescrito a mao traria CRLF e o gate falharia sem que nada estivesse
errado.

Uso: python scripts/gerar-pacote.py [raiz-do-repo]
"""

import pathlib
import sys
import zipfile

ESPERADO = {
    'index.html': 'prototypes/plano/index.html',
    'app.css': 'prototypes/plano/app.css',
    'app.js': 'prototypes/plano/app.js',
    'data.js': 'prototypes/plano/data.js',
    'product.md': 'prototypes/plano/product.md',
    'gerar-data.mjs': 'prototypes/plano/gerar-data.mjs',
    'diagramas.html': 'docs/knowledge-base/diagramas.html',
    'produto-pauta.html': 'docs/artifacts/produto-pauta.html',
    'product-ux.md': 'docs/knowledge-base/product-ux.md',
    'LEIA-ME.txt': 'docs/prototipo/LEIA-ME.txt',
    'dados/ordens.csv': 'docs/datasets/ordens.csv',
    'dados/capacidade.csv': 'docs/datasets/capacidade.csv',
    'dados/apontamentos.csv': 'docs/datasets/apontamentos.csv',
    'dados/tempos_padrao.csv': 'docs/datasets/tempos_padrao.csv',
    'dados/materiais.csv': 'docs/datasets/materiais.csv',
    'dados/instalacoes.csv': 'docs/datasets/instalacoes.csv',
}


def conteudo(caminho: pathlib.Path) -> bytes:
    """O conteudo como o git o guarda: CRLF normalizado para LF."""
    return caminho.read_bytes().replace(b'\r\n', b'\n')


def main() -> int:
    raiz = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.').resolve()
    destino = raiz / 'docs/prototipo/pacote-artefactos.zip'
    with zipfile.ZipFile(destino, 'w', zipfile.ZIP_DEFLATED) as pacote:
        for entrada, origem in sorted(ESPERADO.items()):
            pacote.writestr(entrada, conteudo(raiz / origem))
    with zipfile.ZipFile(destino) as pacote:
        nomes = sorted(n for n in pacote.namelist() if not n.endswith('/'))
        if set(nomes) != set(ESPERADO):
            print('FALHA: o conteudo do pacote nao e o esperado')
            return 1
        for entrada, origem in ESPERADO.items():
            if pacote.read(entrada) != conteudo(raiz / origem):
                print('FALHA: %s esta desatualizado face a %s' % (entrada, origem))
                return 1
    print('pacote: %d entradas em sintonia com a origem' % len(ESPERADO))
    return 0


if __name__ == '__main__':
    sys.exit(main())
