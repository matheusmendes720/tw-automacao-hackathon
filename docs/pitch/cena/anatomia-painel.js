/* Geometria auditada da Fig 2 (seccao do painel de comando), em milimetros.
 *
 * Gerado por: node docs/pitch/anatomia/build-fig2-painel.mjs --cena
 * Consumido por: docs/pitch/composicao-servicos-3d.html e pela planta 3D
 * (docs/privado/produto/planta-3d/), atraves do conversor cena/cena-three.js.
 *
 * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a
 * geometria, muda-se a figura e corre-se o gerador de novo.
 */
globalThis.ANATOMIA_PAINEL = {
  "versao": 2,
  "unidade": "mm",
  "fonte": "Fig 2 - seccao do painel de comando, auditado pelo kit Anatomy",
  "grupos": {
    "rack": "Chapa e trilho DIN",
    "clp": "CLP e modulos de I/O",
    "drive": "Inversor de frequencia",
    "breakers": "Disjuntores",
    "aux": "IHM, multimedidor e comando"
  },
  "niveis": [
    {
      "id": "L0",
      "say": "Painel montado · a porta fechada, como a TW entrega",
      "pecas": []
    },
    {
      "id": "L1",
      "say": "A porta dobra e os dispositivos saem do trilho DIN",
      "pecas": [
        "clp",
        "drive",
        "breakers",
        "aux"
      ]
    },
    {
      "id": "L2",
      "say": "Inversor aberto · teclado e dissipador fora",
      "pecas": [
        "drive"
      ]
    },
    {
      "id": "L3",
      "say": "CLP aberto · a tampa revela os bornes",
      "pecas": [
        "clp"
      ]
    }
  ],
  "pecas": [
    {
      "nome": "rack.plate",
      "grupo": "rack",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          0,
          8,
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
          320,
          8,
          400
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
      "nome": "rack.rail",
      "grupo": "rack",
      "material": "inox",
      "forma": {
        "tipo": "caixa",
        "centro": [
          0,
          19.75,
          317.5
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
          3.75,
          17.5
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
      "nome": "rack.duct",
      "grupo": "rack",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -80,
          56,
          155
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
          220,
          40,
          15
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
      "nome": "rack.terminals",
      "grupo": "rack",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -170,
          51,
          70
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
          130,
          35,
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
      "nome": "clp.cpu",
      "grupo": "clp",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -245,
          68.5,
          375.5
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
          55,
          45,
          40.50000000000001
        ]
      },
      "m1": [
        0,
        140,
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
      "nome": "clp.io",
      "grupo": "clp",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -62,
          68.5,
          362.5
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
          128,
          45,
          27.5
        ]
      },
      "m1": [
        0,
        140,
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
      "nome": "clp.terminals",
      "grupo": "clp",
      "material": "dourado",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -146,
          124.5,
          347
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
          144,
          7.000000000000002,
          15
        ]
      },
      "m1": [
        0,
        140,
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
      "nome": "clp.cover",
      "grupo": "clp",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -116.00000000000001,
          139.5,
          372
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
          190,
          4.0000000000000036,
          50
        ]
      },
      "m1": [
        0,
        140,
        0
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        180,
        0,
        0
      ]
    },
    {
      "nome": "drive.body",
      "grupo": "drive",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          195,
          133.5,
          480.5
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
          75,
          110,
          145.5
        ]
      },
      "m1": [
        0,
        140,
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
      "nome": "drive.sink",
      "grupo": "drive",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          195,
          133.5,
          661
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
          65,
          100,
          34.999999999999964
        ]
      },
      "m1": [
        0,
        140,
        0
      ],
      "m2": [
        0,
        0,
        160
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "drive.keypad",
      "grupo": "drive",
      "material": "verde",
      "forma": {
        "tipo": "caixa",
        "centro": [
          195,
          251.50000000000003,
          520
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
          61.00000000000001,
          8.000000000000007,
          60
        ]
      },
      "m1": [
        0,
        140,
        0
      ],
      "m2": [
        0,
        160,
        0
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "aux.breakers",
      "grupo": "breakers",
      "material": "dourado",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -194,
          63.5,
          225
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
          106,
          40,
          45
        ]
      },
      "m1": [
        0,
        140,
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
      "nome": "aux.meter",
      "grupo": "aux",
      "material": "verde",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -150,
          63.5,
          510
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
          50,
          40,
          50
        ]
      },
      "m1": [
        0,
        140,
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
      "nome": "aux.trafo",
      "grupo": "aux",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          210,
          103.50000000000001,
          90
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
          70,
          80,
          70
        ]
      },
      "m1": [
        0,
        140,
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
      "nome": "aux.ihm",
      "grupo": "aux",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          195,
          24.000000000000004,
          710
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
          75,
          8,
          70
        ]
      },
      "m1": [
        0,
        140,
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
      "nome": "rack.placa-id",
      "grupo": "rack",
      "material": "preto",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -220,
          18,
          745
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
          80,
          1.9999999999999996,
          25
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
      "nome": "aux.porta",
      "grupo": "aux",
      "material": "cinza",
      "forma": {
        "tipo": "prisma",
        "origem": [
          -352,
          192,
          0
        ],
        "eixo": [
          0,
          0,
          1
        ],
        "u": [
          0.5000000000000001,
          0.8660254037844386,
          0
        ],
        "v": [
          -0.8660254037844386,
          0.5000000000000001,
          0
        ],
        "poligono": [
          [
            6,
            0
          ],
          [
            6,
            12
          ],
          [
            656,
            12
          ],
          [
            656,
            0
          ]
        ],
        "s0": 0,
        "s1": 800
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
      "nome": "aux.dobradica0",
      "grupo": "aux",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -352,
          192,
          0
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
            50,
            0
          ],
          [
            50,
            6
          ],
          [
            150,
            6
          ],
          [
            150,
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
      "nome": "aux.dobradica1",
      "grupo": "aux",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -352,
          192,
          0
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
            360,
            0
          ],
          [
            360,
            6
          ],
          [
            460,
            6
          ],
          [
            460,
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
      "nome": "aux.dobradica2",
      "grupo": "aux",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -352,
          192,
          0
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
            650,
            0
          ],
          [
            650,
            6
          ],
          [
            750,
            6
          ],
          [
            750,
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
      "nome": "aux.door",
      "grupo": "aux",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -325,
          192,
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
          15,
          11.999999999999993,
          400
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
      "nome": "aux.handle",
      "grupo": "aux",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -107.58845726811985,
          651.3332099679081,
          660
        ],
        "eixo": [
          -0.8660254037844386,
          0.5000000000000001,
          0
        ],
        "u": [
          0.5000000000000001,
          0.8660254037844386,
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
            34
          ],
          [
            30,
            34
          ],
          [
            30,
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
      "nome": "aux.stop",
      "grupo": "aux",
      "material": "vermelho",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -312,
          210,
          560
        ],
        "eixo": [
          0,
          1,
          0
        ],
        "u": [
          1,
          0,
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
            12
          ],
          [
            24,
            12
          ],
          [
            24,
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
    }
  ]
};
