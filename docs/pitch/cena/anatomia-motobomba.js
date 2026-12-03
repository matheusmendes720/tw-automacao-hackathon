/* Geometria auditada da Fig 1 (conjunto motobomba acoplado), em milimetros.
 *
 * Gerado por: node docs/pitch/anatomia/build-fig1-motobomba.mjs --cena
 * Consumido por: docs/pitch/composicao-servicos-3d.html e pela planta 3D
 * (docs/privado/produto/planta-3d/), atraves do conversor cena/cena-three.js.
 *
 * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a
 * geometria, muda-se a figura e corre-se o gerador de novo.
 */
globalThis.ANATOMIA_MOTOBOMBA = {
  "versao": 2,
  "unidade": "mm",
  "fonte": "Fig 1 - conjunto motobomba acoplado, auditado pelo kit Anatomy",
  "grupos": {
    "base": "Base metalica",
    "motor": "Motor eletrico 125 cv",
    "coupling": "Acoplamento flexivel",
    "pump": "Bomba centrifuga"
  },
  "niveis": [
    {
      "id": "L0",
      "say": "Montado · o conjunto como a TW entrega",
      "pecas": []
    },
    {
      "id": "L1",
      "say": "4 conjuntos separados: base, motor, acoplamento, bomba",
      "pecas": [
        "base",
        "motor",
        "coupling",
        "pump"
      ]
    },
    {
      "id": "L2",
      "say": "Bomba aberta: carcaca e tampa sobem, mancal e vedacao recuam",
      "pecas": [
        "pump"
      ]
    },
    {
      "id": "L3",
      "say": "Vedacao fora do mancal · a peca que a Garantia cobre",
      "pecas": [
        "pump"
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
          -500,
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
          1200,
          550,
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
      "nome": "base.beam0",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -500,
          -340,
          110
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
          1140,
          40,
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
      "nome": "base.beam1",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -500,
          340,
          110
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
          1140,
          40,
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
      "nome": "base.cross0",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -1530,
          0,
          110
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
          300,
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
      "nome": "base.cross1",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          530,
          0,
          110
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
          300,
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
          -1530,
          -340,
          30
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
      "nome": "base.foot1",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -1530,
          340,
          30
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
      "nome": "base.foot2",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          530,
          -340,
          30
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
      "nome": "base.foot3",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          530,
          340,
          30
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
      "nome": "base.anchors",
      "grupo": "base",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -500,
          0,
          260.5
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
          1100,
          450,
          0.5000000000000071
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
      "nome": "base.tag",
      "grupo": "base",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -1260,
          -400,
          266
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
          260,
          60,
          5.9999999999999964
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
      "nome": "motor.body",
      "grupo": "motor",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -1320,
          0,
          540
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
            120,
            0
          ],
          [
            120,
            196
          ],
          [
            160,
            200
          ],
          [
            700,
            200
          ],
          [
            740,
            190
          ],
          [
            740,
            0
          ]
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.fan",
      "grupo": "motor",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -1320,
          0,
          540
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
            50
          ],
          [
            10,
            90
          ],
          [
            30,
            160
          ],
          [
            60,
            180
          ],
          [
            120,
            180
          ],
          [
            120,
            0
          ]
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.shield",
      "grupo": "motor",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -1320,
          0,
          540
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
            740,
            0
          ],
          [
            740,
            190
          ],
          [
            820,
            190
          ],
          [
            860,
            170
          ],
          [
            860,
            0
          ]
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.gland",
      "grupo": "motor",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -1320,
          0,
          540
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
            860,
            0
          ],
          [
            860,
            80
          ],
          [
            900,
            80
          ],
          [
            900,
            0
          ]
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.shaft",
      "grupo": "motor",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -1320,
          0,
          540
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
            900,
            0
          ],
          [
            900,
            37.5
          ],
          [
            960,
            37.5
          ],
          [
            960,
            0
          ]
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.box",
      "grupo": "motor",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -690,
          0,
          810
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
          130,
          70
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.eye",
      "grupo": "motor",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -690,
          0,
          880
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
            55
          ],
          [
            40,
            55
          ],
          [
            40,
            0
          ]
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.pt100",
      "grupo": "motor",
      "material": "dourado",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -1240,
          0,
          740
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
          40,
          60,
          20
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.nameplate",
      "grupo": "motor",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -700,
          135,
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
          80,
          5,
          40
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.foot0",
      "grupo": "motor",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -1060,
          0,
          300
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
          240,
          40
        ]
      },
      "m1": [
        -400,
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
      "nome": "motor.foot1",
      "grupo": "motor",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -640,
          0,
          300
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
          240,
          40
        ]
      },
      "m1": [
        -400,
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
      "nome": "coupling.hub-motor",
      "grupo": "coupling",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -1320,
          0,
          540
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
            960,
            0
          ],
          [
            960,
            80
          ],
          [
            1040,
            80
          ],
          [
            1040,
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
      "nome": "coupling.tyre",
      "grupo": "coupling",
      "material": "borracha",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -1320,
          0,
          540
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
            1040,
            0
          ],
          [
            1040,
            90
          ],
          [
            1120,
            90
          ],
          [
            1120,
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
      "nome": "coupling.hub-pump",
      "grupo": "coupling",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -1320,
          0,
          540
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
            1120,
            0
          ],
          [
            1120,
            80
          ],
          [
            1200,
            80
          ],
          [
            1200,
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
      "nome": "pump.pedestal",
      "grupo": "pump",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          220,
          0,
          320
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
          160,
          170,
          60
        ]
      },
      "m1": [
        140,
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
      "nome": "pump.riser",
      "grupo": "pump",
      "material": "metal",
      "forma": {
        "tipo": "caixa",
        "centro": [
          120,
          0,
          410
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
          130,
          30
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        -100,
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
      "nome": "pump.shaft",
      "grupo": "pump",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -120,
          0,
          540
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
            16
          ],
          [
            90,
            16
          ],
          [
            90,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        0,
        0,
        420
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.seal-face",
      "grupo": "pump",
      "material": "cinza",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -40,
          -50,
          540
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
            34
          ],
          [
            12,
            34
          ],
          [
            12,
            16
          ],
          [
            0,
            16
          ],
          [
            0,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        -100,
        0,
        0
      ],
      "m3": [
        -60,
        0,
        0
      ]
    },
    {
      "nome": "pump.seal-ring",
      "grupo": "pump",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -64,
          -50,
          540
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
            34
          ],
          [
            12,
            34
          ],
          [
            12,
            22
          ],
          [
            0,
            22
          ],
          [
            0,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        -100,
        0,
        0
      ],
      "m3": [
        -60,
        0,
        0
      ]
    },
    {
      "nome": "pump.seal-spring",
      "grupo": "pump",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -84,
          -50,
          540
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
            18
          ],
          [
            20,
            18
          ],
          [
            20,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        -100,
        0,
        0
      ],
      "m3": [
        -60,
        0,
        0
      ]
    },
    {
      "nome": "pump.housing",
      "grupo": "pump",
      "material": "vermelho",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -120,
          0,
          540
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
            180,
            0
          ],
          [
            180,
            100
          ],
          [
            300,
            100
          ],
          [
            300,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        -100,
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
      "nome": "pump.casing",
      "grupo": "pump",
      "material": "vermelho",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -120,
          0,
          540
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
            300,
            0
          ],
          [
            300,
            100
          ],
          [
            320,
            160
          ],
          [
            420,
            160
          ],
          [
            480,
            130
          ],
          [
            500,
            120
          ],
          [
            500,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        0,
        0,
        420
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.cover",
      "grupo": "pump",
      "material": "vermelho",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          -120,
          0,
          540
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
            500,
            0
          ],
          [
            500,
            120
          ],
          [
            560,
            120
          ],
          [
            560,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        0,
        0,
        580
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.nozzle",
      "grupo": "pump",
      "material": "vermelho",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          280,
          0,
          700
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
            180,
            100
          ],
          [
            180,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        0,
        0,
        420
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.nozzle-flange",
      "grupo": "pump",
      "material": "vermelho",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          280,
          0,
          700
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
            180,
            0
          ],
          [
            180,
            187.5
          ],
          [
            214,
            187.5
          ],
          [
            214,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        0,
        0,
        420
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.discharge-parafusos",
      "grupo": "pump",
      "material": "inox",
      "forma": {
        "tipo": "caixa",
        "centro": [
          280,
          0,
          914.5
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
          160,
          160,
          0.4999999999999716
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        0,
        0,
        420
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "pump.gauge-stem",
      "grupo": "pump",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          280,
          0,
          914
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
            16
          ],
          [
            80,
            16
          ],
          [
            80,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        0,
        0,
        420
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
          280,
          0,
          914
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
            80,
            0
          ],
          [
            80,
            31.5
          ],
          [
            120,
            31.5
          ],
          [
            120,
            0
          ]
        ]
      },
      "m1": [
        140,
        0,
        0
      ],
      "m2": [
        0,
        0,
        420
      ],
      "m3": [
        0,
        0,
        0
      ]
    }
  ]
};
