/* Geometria auditada da Fig 3 (conjunto de incendio), em milimetros.
 *
 * Gerado por: node docs/pitch/anatomia/build-fig3-incendio.mjs --cena
 * Consumido por: docs/pitch/composicao-servicos-3d.html e pela planta 3D
 * (docs/privado/produto/planta-3d/), atraves do conversor cena/cena-three.js.
 *
 * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a
 * geometria, muda-se a figura e corre-se o gerador de novo.
 */
globalThis.ANATOMIA_INCENDIO = {
  "versao": 2,
  "unidade": "mm",
  "fonte": "Fig 3 - conjunto de incendio, auditado pelo kit Anatomy",
  "grupos": {
    "base": "Base metalica",
    "pump": "Bomba principal eletrica",
    "jockey": "Bomba jockey e chave de pressao",
    "panel": "Painel, controlador e sinos"
  },
  "niveis": [
    {
      "id": "L0",
      "say": "Montado · o conjunto como se entrega, com a porta fechada",
      "pecas": []
    },
    {
      "id": "L1",
      "say": "Tres conjuntos separados: bomba, jockey e painel",
      "pecas": [
        "pump",
        "jockey",
        "panel"
      ]
    },
    {
      "id": "L2",
      "say": "Bomba aberta · o motor sobe e revela o acoplamento",
      "pecas": [
        "pump"
      ]
    },
    {
      "id": "L3",
      "say": "Painel aberto · a porta dobrada e o controlador sai",
      "pecas": [
        "panel"
      ]
    }
  ],
  "pecas": [
    {
      "nome": "base.plate",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          50,
          0,
          210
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
          750,
          400,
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
      "nome": "base.foot0",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -570,
          -260,
          80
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
          40,
          80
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
      "nome": "base.foot1",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -570,
          260,
          80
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
          40,
          80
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
      "nome": "base.foot2",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          510,
          -260,
          80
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
          40,
          80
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
      "nome": "base.foot3",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          510,
          260,
          80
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
          40,
          80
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
      "nome": "pump.foot",
      "grupo": "pump",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -460,
          0,
          290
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
          150,
          140,
          30
        ]
      },
      "m1": [
        -160,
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
      "nome": "pump.flange",
      "grupo": "pump",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -460,
          0,
          320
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
            140
          ],
          [
            40,
            140
          ],
          [
            40,
            0
          ]
        ]
      },
      "m1": [
        -160,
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
      "nome": "pump.stack",
      "grupo": "pump",
      "material": "vermelho",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -460,
          0,
          360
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
            90
          ],
          [
            300,
            90
          ],
          [
            300,
            0
          ]
        ]
      },
      "m1": [
        -160,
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
      "nome": "pump.head",
      "grupo": "pump",
      "material": "vermelho",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -460,
          0,
          660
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
            110
          ],
          [
            120,
            110
          ],
          [
            120,
            0
          ]
        ]
      },
      "m1": [
        -160,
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
      "nome": "pump.coupling",
      "grupo": "pump",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -460,
          0,
          780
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
            50,
            50
          ],
          [
            50,
            0
          ]
        ]
      },
      "m1": [
        -160,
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
      "nome": "pump.motor",
      "grupo": "pump",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -460,
          0,
          830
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
            120
          ],
          [
            280,
            120
          ],
          [
            280,
            0
          ]
        ]
      },
      "m1": [
        -160,
        0,
        0
      ],
      "m2": [
        0,
        0,
        340
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.fan",
      "grupo": "pump",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -460,
          0,
          1110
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
            110
          ],
          [
            60,
            110
          ],
          [
            60,
            0
          ]
        ]
      },
      "m1": [
        -160,
        0,
        0
      ],
      "m2": [
        0,
        0,
        340
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.box",
      "grupo": "pump",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -460,
          160,
          900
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
          60,
          40,
          40
        ]
      },
      "m1": [
        -160,
        0,
        0
      ],
      "m2": [
        0,
        0,
        340
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.discharge",
      "grupo": "pump",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -350,
          0,
          740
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
            80
          ],
          [
            190,
            80
          ],
          [
            190,
            0
          ]
        ]
      },
      "m1": [
        -160,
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
      "nome": "pump.check",
      "grupo": "pump",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -160,
          0,
          820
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
            60
          ],
          [
            100,
            60
          ],
          [
            100,
            0
          ]
        ]
      },
      "m1": [
        -160,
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
      "nome": "pump.gauge",
      "grupo": "pump",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -160,
          0,
          920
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
            31.5
          ],
          [
            80,
            31.5
          ],
          [
            80,
            0
          ]
        ]
      },
      "m1": [
        -160,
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
      "nome": "jockey.tank",
      "grupo": "jockey",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          60,
          0,
          260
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
            130
          ],
          [
            220,
            130
          ],
          [
            220,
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
      "nome": "jockey.pump",
      "grupo": "jockey",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          240,
          0,
          260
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
            200,
            50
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
      "nome": "jockey.motor",
      "grupo": "jockey",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          240,
          0,
          460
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
            60
          ],
          [
            80,
            60
          ],
          [
            80,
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
      "nome": "jockey.switch",
      "grupo": "jockey",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          355,
          -5,
          360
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
          35,
          45,
          60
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
      "nome": "panel.body",
      "grupo": "panel",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          650,
          0,
          430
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
          100,
          170
        ]
      },
      "m1": [
        160,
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
      "nome": "panel.porta",
      "grupo": "panel",
      "material": "cinza",
      "forma": {
        "tipo": "prisma",
        "origem": [
          784,
          106,
          260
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
            4,
            0
          ],
          [
            4,
            8
          ],
          [
            264,
            8
          ],
          [
            264,
            0
          ]
        ],
        "s0": 0,
        "s1": 340
      },
      "m1": [
        160,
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
      "nome": "panel.dobradica0",
      "grupo": "panel",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          784,
          106,
          260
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
            20,
            0
          ],
          [
            20,
            5
          ],
          [
            90,
            5
          ],
          [
            90,
            0
          ]
        ]
      },
      "m1": [
        160,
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
      "nome": "panel.dobradica1",
      "grupo": "panel",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          784,
          106,
          260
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
            250,
            0
          ],
          [
            250,
            5
          ],
          [
            320,
            5
          ],
          [
            320,
            0
          ]
        ]
      },
      "m1": [
        160,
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
      "nome": "panel.controller",
      "grupo": "panel",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          610,
          124,
          430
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
          60,
          20,
          90
        ]
      },
      "m1": [
        160,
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
        140,
        0
      ]
    },
    {
      "nome": "panel.bracket",
      "grupo": "panel",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          650,
          -60,
          620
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
          110,
          20,
          20
        ]
      },
      "m1": [
        160,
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
        180
      ]
    },
    {
      "nome": "panel.bells",
      "grupo": "panel",
      "material": "dourado",
      "forma": {
        "tipo": "bola",
        "centro": [
          580,
          -50,
          696
        ],
        "raio": 50
      },
      "m1": [
        160,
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
        180
      ]
    }
  ]
};
