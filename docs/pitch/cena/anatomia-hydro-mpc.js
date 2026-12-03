/* Geometria auditada da Fig 4 (conjunto de pressurizacao Grundfos Hydro MPC-F), em milimetros.
 *
 * Gerado por: node docs/pitch/anatomia/build-fig4-hydro-mpc.mjs --cena
 * Consumido por: docs/pitch/composicao-servicos-3d.html e pela planta 3D
 * (docs/privado/produto/planta-3d/), atraves do conversor cena/cena-three.js.
 *
 * Nao editar a mao: o ficheiro e reescrito pelo gerador. Para mudar a
 * geometria, muda-se a figura e corre-se o gerador de novo.
 */
globalThis.ANATOMIA_HYDRO_MPC = {
  "versao": 2,
  "unidade": "mm",
  "fonte": "Fig 4 - conjunto de pressurizacao Grundfos Hydro MPC-F, auditado pelo kit Anatomy",
  "grupos": {
    "chassi": "Chassi em inox AISI 304",
    "colectores": "Colectores DN 200 PN 16",
    "bombas": "6 bombas CR 45-4",
    "quadro": "Quadro de comando"
  },
  "niveis": [
    {
      "id": "L0",
      "say": "Montado · o conjunto de pressurizacao como a TW entrega",
      "pecas": []
    },
    {
      "id": "L1",
      "say": "As 6 bombas saem do chassi e a porta do quadro dobra",
      "pecas": [
        "bombas"
      ]
    },
    {
      "id": "L2",
      "say": "O motor sobe e a cabeca da bomba fica a vista",
      "pecas": [
        "bombas"
      ]
    },
    {
      "id": "L3",
      "say": "A vedacao HQQE sai do cartucho · a peca de stock",
      "pecas": [
        "bombas"
      ]
    }
  ],
  "pecas": [
    {
      "nome": "chassi.base",
      "grupo": "chassi",
      "material": "inox",
      "forma": {
        "tipo": "caixa",
        "centro": [
          1513,
          695,
          40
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
          1513,
          695,
          40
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
      "nome": "chassi.vigas0",
      "grupo": "chassi",
      "material": "inox",
      "forma": {
        "tipo": "caixa",
        "centro": [
          1513,
          35,
          95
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
          1513,
          35,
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
      "nome": "chassi.vigas1",
      "grupo": "chassi",
      "material": "inox",
      "forma": {
        "tipo": "caixa",
        "centro": [
          1513,
          1355,
          95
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
          1513,
          35,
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
      "nome": "chassi.placa",
      "grupo": "chassi",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          270,
          1275,
          116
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
          230,
          45,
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
      "nome": "colector.succao",
      "grupo": "colectores",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          0,
          170,
          250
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
            20,
            0
          ],
          [
            20,
            100
          ],
          [
            3026,
            100
          ],
          [
            3026,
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
      "nome": "colector.flangesuccao",
      "grupo": "colectores",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          0,
          170,
          250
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
            170
          ],
          [
            20,
            170
          ],
          [
            20,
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
      "nome": "colector.furossuccao",
      "grupo": "colectores",
      "material": "inox",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -2,
          170,
          250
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
          3,
          147.5,
          147.5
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
      "nome": "colector.descarga",
      "grupo": "colectores",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          0,
          1220,
          250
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
            20,
            0
          ],
          [
            20,
            100
          ],
          [
            3026,
            100
          ],
          [
            3026,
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
      "nome": "colector.flangedescarga",
      "grupo": "colectores",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          0,
          1220,
          250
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
            170
          ],
          [
            20,
            170
          ],
          [
            20,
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
      "nome": "colector.furosdescarga",
      "grupo": "colectores",
      "material": "inox",
      "forma": {
        "tipo": "caixa",
        "centro": [
          -2,
          1220,
          250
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
          3,
          147.5,
          147.5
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
      "nome": "bomba0.base",
      "grupo": "bombas",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          263.0000000000001,
          695,
          180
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
          157,
          175,
          70
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba0.corpo",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          263.0000000000001,
          695,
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
            80
          ],
          [
            500,
            80
          ],
          [
            580,
            102
          ],
          [
            769,
            102
          ],
          [
            769,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba0.vedacao",
      "grupo": "bombas",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          263.0000000000001,
          695,
          1019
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
            35
          ],
          [
            60,
            35
          ],
          [
            60,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        140
      ]
    },
    {
      "nome": "bomba0.acoplamento",
      "grupo": "bombas",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          263.0000000000001,
          695,
          1079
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
            26
          ],
          [
            32,
            26
          ],
          [
            32,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba0.motor",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          263.0000000000001,
          695,
          1111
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
            102
          ],
          [
            300,
            102
          ],
          [
            360,
            85
          ],
          [
            378.9999999999999,
            85
          ],
          [
            378.9999999999999,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba0.caixa",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          338.0000000000001,
          832,
          1224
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
          35,
          65
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba0.succao",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          263.0000000000001,
          520,
          250
        ],
        "eixo": [
          0,
          -1,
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            50
          ],
          [
            150,
            50
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba0.descarga",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          263.0000000000001,
          870,
          250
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            45
          ],
          [
            150,
            45
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba1.base",
      "grupo": "bombas",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          763.0000000000001,
          695,
          180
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
          156.99999999999994,
          175,
          70
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba1.corpo",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          763.0000000000001,
          695,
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
            80
          ],
          [
            500,
            80
          ],
          [
            580,
            102
          ],
          [
            769,
            102
          ],
          [
            769,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba1.vedacao",
      "grupo": "bombas",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          763.0000000000001,
          695,
          1019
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
            35
          ],
          [
            60,
            35
          ],
          [
            60,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        140
      ]
    },
    {
      "nome": "bomba1.acoplamento",
      "grupo": "bombas",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          763.0000000000001,
          695,
          1079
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
            26
          ],
          [
            32,
            26
          ],
          [
            32,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba1.motor",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          763.0000000000001,
          695,
          1111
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
            102
          ],
          [
            300,
            102
          ],
          [
            360,
            85
          ],
          [
            378.9999999999999,
            85
          ],
          [
            378.9999999999999,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba1.caixa",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          838.0000000000001,
          832,
          1224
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
          35,
          65
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba1.succao",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          763.0000000000001,
          520,
          250
        ],
        "eixo": [
          0,
          -1,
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            50
          ],
          [
            150,
            50
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba1.descarga",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          763.0000000000001,
          870,
          250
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            45
          ],
          [
            150,
            45
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba2.base",
      "grupo": "bombas",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          1263,
          695,
          180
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
          156.99999999999994,
          175,
          70
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba2.corpo",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1263,
          695,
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
            80
          ],
          [
            500,
            80
          ],
          [
            580,
            102
          ],
          [
            769,
            102
          ],
          [
            769,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba2.vedacao",
      "grupo": "bombas",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1263,
          695,
          1019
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
            35
          ],
          [
            60,
            35
          ],
          [
            60,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        140
      ]
    },
    {
      "nome": "bomba2.acoplamento",
      "grupo": "bombas",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1263,
          695,
          1079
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
            26
          ],
          [
            32,
            26
          ],
          [
            32,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba2.motor",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1263,
          695,
          1111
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
            102
          ],
          [
            300,
            102
          ],
          [
            360,
            85
          ],
          [
            378.9999999999999,
            85
          ],
          [
            378.9999999999999,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba2.caixa",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          1338,
          832,
          1224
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
          35,
          65
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba2.succao",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1263,
          520,
          250
        ],
        "eixo": [
          0,
          -1,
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            50
          ],
          [
            150,
            50
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba2.descarga",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1263,
          870,
          250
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            45
          ],
          [
            150,
            45
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba3.base",
      "grupo": "bombas",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          1763,
          695,
          180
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
          157.00000000000003,
          175,
          70
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba3.corpo",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1763,
          695,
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
            80
          ],
          [
            500,
            80
          ],
          [
            580,
            102
          ],
          [
            769,
            102
          ],
          [
            769,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba3.vedacao",
      "grupo": "bombas",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1763,
          695,
          1019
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
            35
          ],
          [
            60,
            35
          ],
          [
            60,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        140
      ]
    },
    {
      "nome": "bomba3.acoplamento",
      "grupo": "bombas",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1763,
          695,
          1079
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
            26
          ],
          [
            32,
            26
          ],
          [
            32,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba3.motor",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1763,
          695,
          1111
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
            102
          ],
          [
            300,
            102
          ],
          [
            360,
            85
          ],
          [
            378.9999999999999,
            85
          ],
          [
            378.9999999999999,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba3.caixa",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          1838,
          832,
          1224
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
          35,
          65
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba3.succao",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1763,
          520,
          250
        ],
        "eixo": [
          0,
          -1,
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            50
          ],
          [
            150,
            50
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba3.descarga",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          1763,
          870,
          250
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            45
          ],
          [
            150,
            45
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba4.base",
      "grupo": "bombas",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          2263,
          695,
          180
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
          157.00000000000003,
          175,
          70
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba4.corpo",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2263,
          695,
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
            80
          ],
          [
            500,
            80
          ],
          [
            580,
            102
          ],
          [
            769,
            102
          ],
          [
            769,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba4.vedacao",
      "grupo": "bombas",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2263,
          695,
          1019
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
            35
          ],
          [
            60,
            35
          ],
          [
            60,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        140
      ]
    },
    {
      "nome": "bomba4.acoplamento",
      "grupo": "bombas",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2263,
          695,
          1079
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
            26
          ],
          [
            32,
            26
          ],
          [
            32,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba4.motor",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2263,
          695,
          1111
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
            102
          ],
          [
            300,
            102
          ],
          [
            360,
            85
          ],
          [
            378.9999999999999,
            85
          ],
          [
            378.9999999999999,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba4.caixa",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          2338,
          832,
          1224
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
          35,
          65
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba4.succao",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2263,
          520,
          250
        ],
        "eixo": [
          0,
          -1,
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            50
          ],
          [
            150,
            50
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba4.descarga",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2263,
          870,
          250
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            45
          ],
          [
            150,
            45
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba5.base",
      "grupo": "bombas",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          2763,
          695,
          180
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
          156.9999999999999,
          175,
          70
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba5.corpo",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2763,
          695,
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
            80
          ],
          [
            500,
            80
          ],
          [
            580,
            102
          ],
          [
            769,
            102
          ],
          [
            769,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba5.vedacao",
      "grupo": "bombas",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2763,
          695,
          1019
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
            35
          ],
          [
            60,
            35
          ],
          [
            60,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        0
      ],
      "m3": [
        0,
        0,
        140
      ]
    },
    {
      "nome": "bomba5.acoplamento",
      "grupo": "bombas",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2763,
          695,
          1079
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
            26
          ],
          [
            32,
            26
          ],
          [
            32,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba5.motor",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2763,
          695,
          1111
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
            102
          ],
          [
            300,
            102
          ],
          [
            360,
            85
          ],
          [
            378.9999999999999,
            85
          ],
          [
            378.9999999999999,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba5.caixa",
      "grupo": "bombas",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          2838,
          832,
          1224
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
          35,
          65
        ]
      },
      "m1": [
        0,
        0,
        160
      ],
      "m2": [
        0,
        0,
        260
      ],
      "m3": [
        0,
        0,
        0
      ]
    },
    {
      "nome": "bomba5.succao",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2763,
          520,
          250
        ],
        "eixo": [
          0,
          -1,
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            50
          ],
          [
            150,
            50
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "bomba5.descarga",
      "grupo": "bombas",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2763,
          870,
          250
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
            32.5
          ],
          [
            75,
            32.5
          ],
          [
            85,
            45
          ],
          [
            150,
            45
          ],
          [
            160,
            32.5
          ],
          [
            250,
            32.5
          ],
          [
            250,
            0
          ]
        ]
      },
      "m1": [
        0,
        0,
        160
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
      "nome": "quadro.fundo",
      "grupo": "quadro",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3546,
          510,
          750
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
          500,
          15,
          720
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
      "nome": "quadro.lado0",
      "grupo": "quadro",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3061,
          710,
          750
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
          185,
          720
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
      "nome": "quadro.lado1",
      "grupo": "quadro",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          4031,
          710,
          750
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
          185,
          720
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
      "nome": "quadro.tampo",
      "grupo": "quadro",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3546,
          710,
          1485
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
          470,
          185,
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
      "nome": "quadro.base",
      "grupo": "quadro",
      "material": "cinza",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3546,
          695,
          15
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
          500,
          200,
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
      "nome": "quadro.cu352",
      "grupo": "quadro",
      "material": "azul",
      "forma": {
        "tipo": "caixa",
        "centro": [
          3496,
          545,
          1010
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
          20,
          150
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
      "nome": "quadro.porta",
      "grupo": "quadro",
      "material": "cinza",
      "forma": {
        "tipo": "prisma",
        "origem": [
          3046,
          895,
          50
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
            966,
            12
          ],
          [
            966,
            0
          ]
        ],
        "s0": 0,
        "s1": 1400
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
      "nome": "quadro.manopla",
      "grupo": "quadro",
      "material": "dourado",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          3826,
          913,
          1000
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
      "nome": "quadro.dobradica0",
      "grupo": "quadro",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          3046,
          895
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
            220,
            0
          ],
          [
            220,
            6
          ],
          [
            340,
            6
          ],
          [
            340,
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
      "nome": "quadro.dobradica1",
      "grupo": "quadro",
      "material": "inox",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          3046,
          895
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
            1060,
            0
          ],
          [
            1060,
            6
          ],
          [
            1180,
            6
          ],
          [
            1180,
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
      "nome": "quadro.transmissor",
      "grupo": "quadro",
      "material": "metal",
      "forma": {
        "tipo": "revolucao",
        "origem": [
          2866,
          1220,
          350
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
            50,
            16
          ],
          [
            50,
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
