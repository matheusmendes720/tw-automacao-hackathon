/* Geometria auditada da Fig 6 (ETA compacta de 100 L/s), em milimetros.
 *
 * Gerado por: node docs/pitch/anatomia/build-fig6-eta.mjs --cena
 * Consumido por: docs/pitch/composicao-servicos-3d.html e pela planta 3D
 * (docs/privado/produto/planta-3d/), atraves do conversor cena/cena-three.js.
 *
 * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a
 * geometria, muda-se a figura e corre-se o gerador de novo.
 */
globalThis.ANATOMIA_ETA = {
  "versao": 2,
  "unidade": "mm",
  "fonte": "Fig 6 - ETA compacta de 100 L/s, auditado pelo kit Anatomy",
  "grupos": {
    "eta": "ETA compacta de 100 L/s em 4 módulos",
    "dosagem": "Sala de química e conjunto de dosagem"
  },
  "niveis": [
    {
      "id": "L0",
      "say": "Montado · a ETA de 100 L/s e a sala de química, como a TW entrega",
      "pecas": []
    },
    {
      "id": "L1",
      "say": "Os decantadores e os floculadores levantam das bases",
      "pecas": [
        "eta"
      ]
    },
    {
      "id": "L2",
      "say": "Uma das três séries de câmaras sai do floculador · a sala de química separa-se",
      "pecas": [
        "eta"
      ]
    },
    {
      "id": "L3",
      "say": "A bomba dosadora DME 375 sai do conjunto, com o tubo de descarga",
      "pecas": [
        "dosagem"
      ]
    }
  ],
  "pecas": [
    {
      "nome": "base.filtros",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          7605,
          2000,
          50
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          7605,
          1100,
          50
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "base.decantador0",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3300,
          5800,
          375
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          3300,
          1800,
          375
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "base.decantador1",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3300,
          9500,
          375
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          3300,
          1800,
          375
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "base.floculador0",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          11700,
          5800,
          375
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          3300,
          1800,
          375
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "base.floculador1",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          11700,
          9500,
          375
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          3300,
          1800,
          375
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "filtro0",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1300,
          2000,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            1000
          ],
          [
            3900,
            1000
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "filtro1",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          3822,
          2000,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            1000
          ],
          [
            3900,
            1000
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "filtro2",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          6344,
          2000,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            1000
          ],
          [
            3900,
            1000
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "filtro3",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          8866,
          2000,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            1000
          ],
          [
            3900,
            1000
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "filtro4",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          11388,
          2000,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            1000
          ],
          [
            3900,
            1000
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "filtro5",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          13910,
          2000,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            1000
          ],
          [
            3900,
            1000
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "decantador0",
      "grupo": "eta",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3300,
          5800,
          2550
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          3000,
          1500,
          1800
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "decantador1",
      "grupo": "eta",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3300,
          9500,
          2550
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          3000,
          1500,
          1800
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_0_0",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9100,
          4700,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        700
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_0_1",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9966.666666666666,
          4700,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        700
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_0_2",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          10833.333333333332,
          4700,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        700
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_0_3",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          11700,
          4700,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        700
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_0_4",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          12566.666666666668,
          4700,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        700
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_0_5",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          13433.333333333336,
          4700,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        700
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_0_6",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          14300,
          4700,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        700
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_1_0",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9100,
          5800,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_1_1",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9966.666666666666,
          5800,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_1_2",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          10833.333333333332,
          5800,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_1_3",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          11700,
          5800,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_1_4",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          12566.666666666668,
          5800,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_1_5",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          13433.333333333336,
          5800,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_1_6",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          14300,
          5800,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_2_0",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9100,
          6900,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_2_1",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9966.666666666666,
          6900,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_2_2",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          10833.333333333332,
          6900,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_2_3",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          11700,
          6900,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_2_4",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          12566.666666666668,
          6900,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_2_5",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          13433.333333333336,
          6900,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo0_2_6",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          14300,
          6900,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_0_0",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9100,
          8400,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_0_1",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9966.666666666666,
          8400,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_0_2",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          10833.333333333332,
          8400,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_0_3",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          11700,
          8400,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_0_4",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          12566.666666666668,
          8400,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_0_5",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          13433.333333333336,
          8400,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_0_6",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          14300,
          8400,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_1_0",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9100,
          9500,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_1_1",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9966.666666666666,
          9500,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_1_2",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          10833.333333333332,
          9500,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_1_3",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          11700,
          9500,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_1_4",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          12566.666666666668,
          9500,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_1_5",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          13433.333333333336,
          9500,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_1_6",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          14300,
          9500,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_2_0",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9100,
          10600,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_2_1",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          9966.666666666666,
          10600,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_2_2",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          10833.333333333332,
          10600,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_2_3",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          11700,
          10600,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_2_4",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          12566.666666666668,
          10600,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_2_5",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          13433.333333333336,
          10600,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubo1_2_6",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          14300,
          10600,
          750
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            400
          ],
          [
            3900,
            400
          ],
          [
            3900,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        550
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "canal",
      "grupo": "eta",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          7500,
          3550,
          1000
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          7200,
          350,
          1000
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "parshall",
      "grupo": "eta",
      "material": "inox",
      "forma": {
        "tipo": "caixa",
        "centro": [
          15700,
          6900,
          800
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          700,
          500,
          800
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "parshall.soleira",
      "grupo": "eta",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          15700,
          6900,
          1660
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          400,
          300,
          30
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubagem.entrada",
      "grupo": "eta",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          16400,
          6900,
          900
        ],
        "eixo": [
          1,
          0,
          0
        ],
        "u": [
          0,
          1,
          0
        ],
        "v": [
          0,
          0,
          1
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            150
          ],
          [
            2400,
            150
          ],
          [
            2400,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "tubagem.saida",
      "grupo": "eta",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          15210,
          2000,
          1200
        ],
        "eixo": [
          1,
          0,
          0
        ],
        "u": [
          0,
          1,
          0
        ],
        "v": [
          0,
          0,
          1
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            150
          ],
          [
            2600,
            150
          ],
          [
            2600,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "painel.corpo",
      "grupo": "eta",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          17250,
          8750,
          950
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          650,
          350,
          950
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.piso",
      "grupo": "dosagem",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          5800,
          12550,
          50
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          3300,
          950,
          50
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.tanque0",
      "grupo": "dosagem",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          3800,
          12500,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            800
          ],
          [
            1250,
            800
          ],
          [
            1250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.eixo0",
      "grupo": "dosagem",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          3800,
          12500,
          1350
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            50
          ],
          [
            350,
            50
          ],
          [
            350,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.motor0",
      "grupo": "dosagem",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3800,
          12500,
          1925
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          200,
          200,
          225
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.tanque1",
      "grupo": "dosagem",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          6000,
          12500,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            800
          ],
          [
            1250,
            800
          ],
          [
            1250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.eixo1",
      "grupo": "dosagem",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          6000,
          12500,
          1350
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            50
          ],
          [
            350,
            50
          ],
          [
            350,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.motor1",
      "grupo": "dosagem",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          6000,
          12500,
          1925
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          200,
          200,
          225
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.linha1",
      "grupo": "dosagem",
      "material": "borracha",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          6800,
          12500,
          400
        ],
        "eixo": [
          1,
          0,
          0
        ],
        "u": [
          0,
          1,
          0
        ],
        "v": [
          0,
          0,
          1
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            75
          ],
          [
            200,
            75
          ],
          [
            200,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.valvula",
      "grupo": "dosagem",
      "material": "dourado",
      "forma": {
        "tipo": "caixa",
        "centro": [
          7100,
          12500,
          400
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          100,
          100,
          150
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.linha2",
      "grupo": "dosagem",
      "material": "borracha",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          7200,
          12500,
          400
        ],
        "eixo": [
          1,
          0,
          0
        ],
        "u": [
          0,
          1,
          0
        ],
        "v": [
          0,
          0,
          1
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            75
          ],
          [
            300,
            75
          ],
          [
            300,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "quimica.bomba",
      "grupo": "dosagem",
      "material": "dourado",
      "forma": {
        "tipo": "caixa",
        "centro": [
          7619,
          12500,
          175
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          118.99999999999977,
          108.99999999999977,
          75
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        260
      ]
    },
    {
      "nome": "quimica.motorBomba",
      "grupo": "dosagem",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          7619,
          12500,
          250
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            100
          ],
          [
            260,
            100
          ],
          [
            260,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        260
      ]
    },
    {
      "nome": "quimica.riser",
      "grupo": "dosagem",
      "material": "borracha",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          7813,
          12500,
          100
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          1,
          0,
          0
        ],
        "v": [
          0,
          1,
          0
        ],
        "perfil": [
          [
            0,
            0
          ],
          [
            0,
            75
          ],
          [
            3000,
            75
          ],
          [
            3000,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        260
      ]
    },
    {
      "nome": "quimica.painel",
      "grupo": "dosagem",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          8400,
          12000,
          550
        ],
        "eixos": [
          [
            1,
            0,
            0
          ],
          [
            0,
            1,
            0
          ],
          [
            0,
            0,
            1
          ]
        ],
        "metade": [
          300,
          200,
          450
        ]
      },
      "m1": [
        0,
        0,
        0
      ],
      "m2": [
        -600,
        900,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    }
  ]
};
