/* Catalogo dos seis modelos do caderno de anatomia.
 *
 * Gerado por: node docs/pitch/anatomia3d/build-catalogo.mjs
 * Consumido por: a composicao 3D do pitch, a planta 3D e a landing.
 *
 * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a
 * geometria, muda-se a figura e corre-se o gerador de novo.
 */
globalThis.ANATOMIA_MODELOS = {
  "versao": 1,
  "unidade": "mm",
  "gerador": "docs/pitch/anatomia3d/build-catalogo.mjs",
  "fonte": "Fig 1 a Fig 6 do caderno de anatomia (kit Anatomy), auditadas",
  "modelos": [
    {
      "id": "motobomba",
      "figura": "ANATOMIA_MOTOBOMBA",
      "titulo": "Conjunto motobomba acoplado",
      "linha": "moto-bomba",
      "estacao": 5,
      "produto": true,
      "terceiro": null,
      "gerador": "build-fig1-motobomba.mjs",
      "manifest": "cena/anatomia-motobomba.js",
      "figuraSvg": "anatomia/motobomba.html",
      "figura3d": "anatomia/motobomba-3d.html",
      "pecas": 39,
      "grupos": [
        "base",
        "motor",
        "coupling",
        "pump"
      ],
      "niveis": [
        {
          "id": "L0",
          "say": "Montado · o conjunto como a TW entrega"
        },
        {
          "id": "L1",
          "say": "4 conjuntos separados: base, motor, acoplamento, bomba"
        },
        {
          "id": "L2",
          "say": "Bomba aberta: carcaca e tampa sobem, mancal e vedacao recuam"
        },
        {
          "id": "L3",
          "say": "Vedacao fora do mancal · a peca que a Garantia cobre"
        }
      ],
      "pegada": {
        "largura": 2400,
        "profundidade": 1100,
        "altura": 1102
      },
      "extensao": {
        "min": [
          -1700,
          -550,
          0
        ],
        "max": [
          700,
          550,
          1102
        ]
      }
    },
    {
      "id": "painel",
      "figura": "ANATOMIA_PAINEL",
      "titulo": "Seccao do painel de comando",
      "linha": "painel",
      "estacao": 4,
      "produto": true,
      "terceiro": null,
      "gerador": "build-fig2-painel.mjs",
      "manifest": "cena/anatomia-painel.js",
      "figuraSvg": "anatomia/painel.html",
      "figura3d": "anatomia/painel-3d.html",
      "pecas": 23,
      "grupos": [
        "rack",
        "clp",
        "drive",
        "breakers",
        "aux"
      ],
      "niveis": [
        {
          "id": "L0",
          "say": "Painel montado · a porta fechada, como a TW entrega"
        },
        {
          "id": "L1",
          "say": "A porta dobra e os dispositivos saem do trilho DIN"
        },
        {
          "id": "L2",
          "say": "Inversor aberto · teclado e dissipador fora"
        },
        {
          "id": "L3",
          "say": "CLP aberto · a tampa revela os bornes"
        }
      ],
      "pegada": {
        "largura": 679,
        "profundidade": 766,
        "altura": 800
      },
      "extensao": {
        "min": [
          -359,
          0,
          0
        ],
        "max": [
          320,
          766,
          800
        ]
      }
    },
    {
      "id": "incendio",
      "figura": "ANATOMIA_INCENDIO",
      "titulo": "Conjunto de incendio",
      "linha": "incendio",
      "estacao": 1,
      "produto": true,
      "terceiro": null,
      "gerador": "build-fig3-incendio.mjs",
      "manifest": "cena/anatomia-incendio.js",
      "figuraSvg": "anatomia/incendio.html",
      "figura3d": "anatomia/incendio-3d.html",
      "pecas": 27,
      "grupos": [
        "base",
        "pump",
        "jockey",
        "panel"
      ],
      "niveis": [
        {
          "id": "L0",
          "say": "Montado · o conjunto como se entrega, com a porta fechada"
        },
        {
          "id": "L1",
          "say": "Tres conjuntos separados: bomba, jockey e painel"
        },
        {
          "id": "L2",
          "say": "Bomba aberta · o motor sobe e revela o acoplamento"
        },
        {
          "id": "L3",
          "say": "Painel aberto · a porta dobrada e o controlador sai"
        }
      ],
      "pegada": {
        "largura": 1616,
        "profundidade": 800,
        "altura": 1280
      },
      "extensao": {
        "min": [
          -700,
          -400,
          0
        ],
        "max": [
          916,
          400,
          1280
        ]
      }
    },
    {
      "id": "hydro-mpc",
      "figura": "ANATOMIA_HYDRO_MPC",
      "titulo": "Conjunto de pressurizacao Hydro MPC-F",
      "linha": "booster",
      "estacao": 3,
      "produto": true,
      "terceiro": null,
      "gerador": "build-fig4-hydro-mpc.mjs",
      "manifest": "cena/anatomia-hydro-mpc.js",
      "figuraSvg": "anatomia/hydro-mpc.html",
      "figura3d": "anatomia/hydro-mpc-3d.html",
      "pecas": 69,
      "grupos": [
        "chassi",
        "colectores",
        "bombas",
        "quadro"
      ],
      "niveis": [
        {
          "id": "L0",
          "say": "Montado · o conjunto de pressurizacao como a TW entrega"
        },
        {
          "id": "L1",
          "say": "As 6 bombas saem do chassi e a porta do quadro dobra"
        },
        {
          "id": "L2",
          "say": "O motor sobe e a cabeca da bomba fica a vista"
        },
        {
          "id": "L3",
          "say": "A vedacao HQQE sai do cartucho · a peca de stock"
        }
      ],
      "pegada": {
        "largura": 4216,
        "profundidade": 1390,
        "altura": 1575
      },
      "extensao": {
        "min": [
          -170,
          0,
          0
        ],
        "max": [
          4046,
          1390,
          1575
        ]
      }
    },
    {
      "id": "v8",
      "figura": "ANATOMIA_V8",
      "titulo": "Motor V8 de 7 litros",
      "linha": "motor",
      "estacao": null,
      "produto": true,
      "terceiro": null,
      "gerador": "build-fig5-v8.mjs",
      "manifest": "cena/anatomia-v8.js",
      "figuraSvg": "anatomia/v8.html",
      "figura3d": "anatomia/v8-3d.html",
      "pecas": 32,
      "grupos": [
        "bloco",
        "cabecas",
        "admissao",
        "escapes"
      ],
      "niveis": [
        {
          "id": "L0",
          "say": "Montado · um V8 de 7 litros, com o cilindro em seccao"
        },
        {
          "id": "L1",
          "say": "Quatro conjuntos: bloco, cabecas, admissao e escapes"
        },
        {
          "id": "L2",
          "say": "A cabeca direita sobe · a linha de valvulas fica a vista"
        },
        {
          "id": "L3",
          "say": "O pistao, os aneis e a biela saem do cilindro"
        }
      ],
      "pegada": {
        "largura": 1094,
        "profundidade": 813,
        "altura": 980
      },
      "extensao": {
        "min": [
          -460,
          -407,
          -220
        ],
        "max": [
          634,
          407,
          760
        ]
      }
    },
    {
      "id": "eta",
      "figura": "ANATOMIA_ETA",
      "titulo": "ETA compacta de 100 L/s",
      "linha": "eta",
      "estacao": null,
      "produto": false,
      "terceiro": "SAAE Amparo/SP",
      "gerador": "build-fig6-eta.mjs",
      "manifest": "cena/anatomia-eta.js",
      "figuraSvg": "anatomia/eta.html",
      "figura3d": "anatomia/eta-3d.html",
      "pecas": 75,
      "grupos": [
        "eta",
        "dosagem"
      ],
      "niveis": [
        {
          "id": "L0",
          "say": "Montado · a ETA de 100 L/s e a sala de química, como a TW entrega"
        },
        {
          "id": "L1",
          "say": "Os decantadores e os floculadores levantam das bases"
        },
        {
          "id": "L2",
          "say": "Uma das três séries de câmaras sai do floculador · a sala de química separa-se"
        },
        {
          "id": "L3",
          "say": "A bomba dosadora DME 375 sai do conjunto, com o tubo de descarga"
        }
      ],
      "pegada": {
        "largura": 18950,
        "profundidade": 12600,
        "altura": 5950
      },
      "extensao": {
        "min": [
          0,
          900,
          -900
        ],
        "max": [
          18950,
          13500,
          5050
        ]
      }
    }
  ]
};
