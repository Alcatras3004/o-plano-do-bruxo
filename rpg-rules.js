window.RPG={
  "attributes": [
    "Corpo",
    "Mente",
    "Emoção"
  ],
  "groups": {
    "Marciais": [
      "Combate",
      "Balística",
      "Tática"
    ],
    "Exploração": [
      "Atletismo",
      "Sobrevivência",
      "Subterfúgio"
    ],
    "Científicos": [
      "Tecnologia",
      "Medicina",
      "Ciência"
    ],
    "Sociais": [
      "Influência",
      "Comando",
      "Erudição"
    ],
    "Extraordinários": [
      "Ocultismo",
      "Psionismo",
      "Vontade"
    ],
    "Espaciais": [
      "Pilotagem",
      "Navegação",
      "Logística"
    ]
  },
  "classes": {
    "Combatente": {
      "a": [
        0,
        1
      ],
      "s": [
        "Combate",
        "Balística",
        "Atletismo"
      ],
      "powers": [
        [
          "Táticas de Assalto",
          "Seu próximo ataque causa +1 de dano."
        ],
        [
          "Armadura do Desprezo",
          "Recebe 1 de Mitigação contra o próximo ataque sofrido."
        ],
        [
          "CQC",
          "Causa +1 de dano corpo a corpo. Se o alvo for do seu tamanho, também o derruba."
        ]
      ]
    },
    "Engenheiro": {
      "a": [
        1,
        0
      ],
      "s": [
        "Tecnologia",
        "Ciência",
        "Pilotagem"
      ],
      "powers": [
        [
          "Engenharia de Campo",
          "Cura 1 ponto de vida de um veículo, alvo mecânico ou item."
        ],
        [
          "Protocolo de Invasão",
          "O alvo tem Desvantagem para resistir ao seu hack."
        ],
        [
          "Sobrecarga",
          "Armas de energia aliadas causam +1 de dano nesta rodada."
        ]
      ]
    },
    "Ranger": {
      "a": [
        0,
        1
      ],
      "s": [
        "Sobrevivência",
        "Subterfúgio",
        "Navegação"
      ],
      "powers": [
        [
          "Marca do Caçador",
          "Marca um alvo por 1 dia. Seus ataques contra ele causam +1 de dano; recebe +2 para rastreá-lo."
        ],
        [
          "Passos Fantasma",
          "+2 em testes para se esconder ou permanecer escondido."
        ],
        [
          "Lore — Xenos",
          "+2 para identificar arte, idiomas, culturas e rastros alienígenas."
        ]
      ]
    },
    "Comandante": {
      "a": [
        2,
        1
      ],
      "s": [
        "Comando",
        "Influência",
        "Tática"
      ],
      "powers": [
        [
          "Voz de Comando",
          "Entra na Estância de Comando. Sofre +1 de dano sempre que recebe dano. A primeira ordem a cada turno concede aos aliados que a seguirem +2 nos testes ou +1 de dano."
        ],
        [
          "Siga Meu Exemplo",
          "Um aliado refaz um teste e mantém o melhor resultado."
        ],
        [
          "Fiel Escudeiro",
          "Está sempre acompanhado de um NPC de sua facção, condizente com sua patente."
        ]
      ]
    },
    "Cientista": {
      "a": [
        1,
        2
      ],
      "s": [
        "Ciência",
        "Medicina",
        "Erudição"
      ],
      "powers": [
        [
          "Medicina de Campo",
          "Cura 1 ponto de vida de um alvo orgânico."
        ],
        [
          "Análise Biológica",
          "Identifica uma vulnerabilidade de uma criatura. O próximo ataque contra ela causa +1 de dano."
        ],
        [
          "Estimulante Experimental",
          "Um aliado recebe +2 em testes de Corpo nesta rodada."
        ]
      ]
    },
    "Mago": {
      "a": [
        1,
        2
      ],
      "s": [
        "Ocultismo",
        "Psionismo",
        "Vontade"
      ],
      "type": "school",
      "special": "Mana máxima igual ao dado de Mente. Recupera toda a Mana após 8 horas de sono. Pode conjurar enquanto possuir Mana; truques são gratuitos.",
      "schools": {
        "Feitiçaria Pedrilhante": [
          [
            "Estalo Pedrilhante",
            "Lança um feixe de magia cristalina.",
            0
          ],
          [
            "Escudo Pedrilhante",
            "1 de Mitigação para até dois alvos contra o próximo ataque de cada um.",
            1
          ],
          [
            "Flechalma Pedrilhante",
            "Projétil cristalino que causa +1 de dano mágico.",
            1
          ],
          [
            "Lançalma Pedrilhante",
            "Projétil cristalino que causa +2 de dano mágico.",
            2
          ]
        ],
        "Feitiçaria Elemental": [
          [
            "Cinese",
            "Manipula o elemento escolhido.",
            0
          ],
          [
            "Revestimento Elemental",
            "Uma arma causa +1 de dano do elemento nesta rodada.",
            1
          ],
          [
            "Dobra Elemental",
            "Redireciona ataque ou manifestação do elemento. Conta como ataque; se falhar, não acerta nem redireciona.",
            1
          ],
          [
            "Tempestade Elemental",
            "Cria zona de dano, causando +1 de dano a todos na área. Duração a definir.",
            2
          ]
        ],
        "Feitiçaria Sacramentada": [
          [
            "Luz Punitiva",
            "Dispara um feixe de luz sagrada.",
            0
          ],
          [
            "Acalentar",
            "Cura 1d6 de vida de um alvo.",
            1
          ],
          [
            "Bênção",
            "Concede +2 a qualquer teste. Custo provisório.",
            1
          ],
          [
            "Escudo de Graça",
            "Todos os aliados recebem Mitigação igual ao atributo Emoção do conjurador. Duração e forma de cálculo a definir.",
            2
          ]
        ]
      }
    },
    "Psyker": {
      "a": [
        2,
        1
      ],
      "s": [
        "Psionismo",
        "Vontade",
        "Ocultismo"
      ],
      "type": "school",
      "special": "Pode conjurar sem gastar Mana, fazendo um teste de Vontade para resistir à Disformidade. Se falhar, o poder se manifesta e ocorre um Fenômeno Psíquico. Mana máxima igual ao dado de Mente e descanso de 8 horas (proposta).",
      "schools": {
        "Sensitivo": [
          [
            "Impulso da Força",
            "Empurra ou puxa um alvo.",
            1
          ],
          [
            "Meditação",
            "Recebe Mitigação e fica atordoado; no turno seguinte recupera 2 de Mana e encerra a condição. Quantidade de Mitigação a definir.",
            1
          ],
          [
            "Truque da Mente",
            "Realiza teste para manipular a mente de alguém. Custo provisório.",
            1
          ]
        ],
        "Algoz": [
          [
            "Estrangulamento da Força",
            "Imobiliza o alvo e causa seu dano. Reativar contra alvo já afetado não custa Mana.",
            1
          ],
          [
            "Ódio Absoluto",
            "Ao sofrer dano de inimigo, recupera 1 de Mana, uma vez por rodada (proposta).",
            0
          ],
          [
            "Relâmpagos da Força",
            "Relâmpagos se propagam entre inimigos próximos, causando dano a todos.",
            2
          ]
        ],
        "Sancionado": [
          [
            "Contemplação da Ruína",
            "Alvo testa Vontade: falha causa Medo e dano integral; sucesso, metade do dano.",
            1
          ],
          [
            "Maldição do Espírito Máquina",
            "Atordoa alvo mecânico; a partir do segundo uso contra o mesmo alvo, ele pode testar para resistir.",
            1
          ],
          [
            "Romper Alma",
            "Alvo testa resistência: falha sofre dano avassalador, sucesso metade. Alvos sem alma são imunes.",
            3
          ]
        ]
      }
    },
    "Cultista": {
      "a": [
        2,
        0
      ],
      "s": [
        "Ocultismo",
        "Vontade",
        "Influência"
      ],
      "type": "cult",
      "special": "A Corrupção é acessível a todos, mas o Cultista busca ativamente o poder do Caos. Mana igual ao dado de Mente e recuperação após 8 horas (proposta).",
      "powers": [
        [
          "Pacto Sombrio",
          "Gasta 1 de Mana e pede um favor a qualquer Deus do Caos. O teste depende do pedido e da afinidade divina. O Deus pode exigir algo em troca."
        ],
        [
          "Bênção Caótica",
          "Passiva sempre ativa, escalonada pela Corrupção do Deus de devoção."
        ],
        [
          "O Preço do Poder",
          "Recupera 2 de Mana, recebe 1 de Corrupção e rola 1d6 para consequência adicional."
        ]
      ]
    }
  },
  "races": {
    "Humano Terráqueo": {
      "a": -1,
      "n": "Orgânico, Humanoide",
      "p": "Serviço Militar",
      "d": "Proficiência com todas as armas simples e táticas."
    },
    "Humano Marciano": {
      "a": 1,
      "n": "Orgânico, Mecânico, Humanoide",
      "p": "Culto da Máquina",
      "d": "Uma vez por combate, cura 1d6 de vida de uma máquina ou alvo mecânico. Pode receber cura orgânica e reparação."
    },
    "Clone": {
      "a": 0,
      "n": "Orgânico, Humanoide",
      "p": "Por Meus Irmãos",
      "d": "A primeira utilização de Romper Limites é automaticamente bem-sucedida. Recupera 1 de Vida; conta como utilização. Recarga ainda a definir."
    },
    "Astartes": {
      "a": 0,
      "b": 3,
      "n": "Orgânico, Humanoide, Sobre-humano",
      "p": "Não Conhecerão Medo",
      "d": "Imune a Medo e Pânico. Fisiologia sobre-humana; não pode descumprir ordens diretas de superiores legítimos. Limite de Corpo d12."
    },
    "Elfo": {
      "a": 2,
      "n": "Orgânico, Humanoide",
      "p": "Caminho dos Ancestrais",
      "variants": {
        "Azuriani": [
          "Herança Psíquica",
          "+2 de Mana máxima."
        ],
        "Exodita": [
          "Elo Primal",
          "+2 para interagir, domesticar ou comandar criaturas não sapientes."
        ],
        "Halerquin": [
          "Proteção do Deus Risonho",
          "Vantagem para resistir à Disformidade e à Corrupção."
        ],
        "Drukhari": [
          "Alimentar-se da Dor",
          "Pode reduzir dano do ataque para 1; alvo testa Vontade ou fica com Medo."
        ],
        "Ynnari": [
          "Força dos Caídos",
          "Quando aliado chega a 0 de vida ou morre, recupera 2 de Mana e recebe +1 de dano no próximo ataque. Não ativa duas vezes pela mesma queda e morte."
        ]
      }
    },
    "Ork": {
      "a": 0,
      "n": "Orgânico, Humanoide; fisiologia fúngica",
      "p": "WAAAGH!!",
      "d": "Ao obter máximo em um dado de dano, rola outro do mesmo tipo e soma. Repete sem limite. Dado de Mente diminui um passo (mínimo d4)."
    },
    "Goblin": {
      "a": 1,
      "n": "Orgânico, Humanoide",
      "p": "Poder da Crença",
      "d": "Pode operar armas sem munição adequada ou consertar equipamentos sem materiais se FALHAR em Mente + Tecnologia. Se passar, não funciona. Tecnologia aumenta um passo."
    },
    "Tritão": {
      "a": 1,
      "n": "Orgânico, Humanoide, Anfíbio",
      "p": "Herança Abissal",
      "d": "Respira dentro e fora da água.",
      "variants": {
        "Morgawr": [
          "Supremacia Psíquica",
          "+2 em Psionismo e para resistir a poderes mentais."
        ],
        "Kaminoano": [
          "Perfeição Genética",
          "Cura orgânica adicional de +1 por passo de Mente acima de d4."
        ],
        "Atlan": [
          "Mercador Nato",
          "+2 para convencer mercadores a comprar mais caro ou vender mais barato."
        ]
      }
    },
    "Protoss": {
      "a": 2,
      "n": "Orgânico, Humanoide",
      "p": "Escudo Psiônico",
      "d": "Uma vez por combate, 1 de Mitigação contra o próximo ataque. Comunicação telepática; alimenta-se de luz."
    },
    "Necron": {
      "a": 0,
      "n": "Mecânico, Humanoide, Sem alma",
      "p": "Protocolos de Reanimação",
      "d": "No início de cada turno em que estiver Moribundo, rola 1d6. Em 6, recupera 1 de Vida e sai da condição. Em 1–5, permanece Moribundo."
    },
    "Androide": {
      "a": 1,
      "n": "Mecânico, Humanoide, Sem alma",
      "p": "Protocolo Adaptativo",
      "d": "Uma vez por combate, aumenta um saber em um passo até o fim do combate (máximo d12). Não respira, come ou bebe; imune a doenças e venenos biológicos; reparação mecânica; vulnerável a hacks."
    },
    "Meio-demônio": {
      "a": 2,
      "n": "Orgânico, Humanoide, Demoníaco",
      "p": "Sangue Profano",
      "d": "Uma vez por cena, usa a dádiva escolhida. Começa com 1 de Corrupção permanente de sua ascendência (proposta).",
      "variants": {
        "Khorne": [
          "Sangue da Carnificina",
          "+2 de dano em um ataque corpo a corpo."
        ],
        "Nurgle": [
          "Carne Imperecível",
          "Recupera 1d6 de vida."
        ],
        "Tzeentch": [
          "Destino Distorcido",
          "Refaz um teste próprio, mantendo o melhor resultado."
        ],
        "Slaanesh": [
          "Perfeição Antinatural",
          "Aumenta um dado de atributo em um passo até fim da rodada."
        ]
      }
    },
    "Alienígena Sortido": {
      "a": -1,
      "n": "Definida pela espécie",
      "p": "Biologia Exótica",
      "d": "Escolha o atributo favorecido e descreva habilidade e fraqueza raciais, com aprovação do mestre."
    }
  },
  "gods": [
    "Khorne",
    "Nurgle",
    "Tzeentch",
    "Slaanesh"
  ],
  "blessings": {
    "Khorne": [
      "Sede de Sangue",
      "+1/+2/+3 de dano corpo a corpo."
    ],
    "Nurgle": [
      "Dádiva do Avô",
      "+1/+2/+3 de Mitigação."
    ],
    "Tzeentch": [
      "Fios do Destino",
      "+1/+2/+3 em testes de Pacto Sombrio."
    ],
    "Slaanesh": [
      "Perfeição Profana",
      "+1/+2/+3 em testes de um saber escolhido."
    ]
  },
  "price": [
    "Incursão Demoníaca — invoca um demônio acidentalmente.",
    "Aberração — cria um Warp Spawn hostil.",
    "Ruptura da Disformidade — 1 de dano em área, incluindo o Cultista.",
    "Refluxo — sofre 1 de dano que ignora Mitigação.",
    "Mácula — recebe mais 1 de Corrupção.",
    "Favor do Caos — nenhuma consequência adicional."
  ],
  "phenomena": [
    "Perigos da Disformidade — uma entidade se manifesta.",
    "Ruptura Psíquica — explosão causa 1 de dano a todos ao redor, inclusive Psyker.",
    "Sobrecarga Mental — atordoado até próximo turno.",
    "Refluxo Psíquico — sofre 1 de dano.",
    "Perturbação — -2 no próximo teste.",
    "Sussurros — sem efeito mecânico."
  ],
  "origins": {
    "Militar": [
      "Tática",
      "Camaradagem",
      "+2 em testes sociais com militares aliados."
    ],
    "Aristocrata": [
      "Influência",
      "Sangue Nobre",
      "Acesso aos círculos sociais da elite de sua civilização."
    ],
    "Criminoso": [
      "Subterfúgio",
      "Submundo",
      "Sabe localizar contatos e mercados clandestinos."
    ],
    "Acadêmico": [
      "Erudição",
      "Fonte Confiável",
      "Uma vez por cena, pode solicitar ao mestre uma informação relacionada à sua formação acadêmica."
    ],
    "Mercador": [
      "Logística",
      "Olho para Negócios",
      "Identifica o valor comercial aproximado de mercadorias."
    ],
    "Operário": [
      "Tecnologia",
      "Mãos à Obra",
      "+2 em testes relacionados ao trabalho industrial de sua especialidade."
    ],
    "Religioso": [
      "Ocultismo",
      "Irmãos de Fé",
      "Pode solicitar abrigo e assistência a membros de sua religião."
    ],
    "Colonizador": [
      "Sobrevivência",
      "Pioneiro",
      "+2 em testes para encontrar recursos naturais."
    ],
    "Espacial": [
      "Navegação",
      "Filho das Estrelas",
      "Ignora penalidades comuns de gravidade reduzida ou nula."
    ],
    "Artista": [
      "Influência",
      "Espetáculo",
      "+2 em testes para entreter ou distrair uma audiência."
    ],
    "Escravo": [
      "Vontade",
      "Insubmisso",
      "+2 para resistir à coerção e intimidação."
    ],
    "Agente": [
      "Subterfúgio",
      "Identidade Falsa",
      "Possui identidade alternativa com documentação apropriada."
    ],
    "Diplomata": [
      "Erudição",
      "Etiqueta",
      "+2 para compreender costumes e protocolos sociais."
    ],
    "Caçador": [
      "Sobrevivência",
      "Conhecimento da Presa",
      "+2 para identificar hábitos e comportamentos de criaturas."
    ],
    "Médico": [
      "Medicina",
      "Juramento",
      "+2 para estabilizar personagens em estado crítico."
    ],
    "Órfão": [
      "Vontade",
      "Por Conta Própria",
      "Uma vez por cena, pode refazer um teste de sobrevivência realizado sem auxílio de aliados."
    ]
  },
  "extremes": [
    {
      "high": [
        "Auge Físico",
        "1 de Mitigação natural e +1 de dano corpo a corpo."
      ],
      "low": [
        "Fragilidade",
        "Sofre +1 de dano de ataques físicos."
      ]
    },
    {
      "high": [
        "Intelecto Superior",
        "Uma vez por cena, refaz um teste que envolva Mente, mantendo o melhor resultado."
      ],
      "low": [
        "Raciocínio Limitado",
        "−2 para compreender informações complexas ou tecnologias desconhecidas."
      ]
    },
    {
      "high": [
        "Espírito Inabalável",
        "Vantagem para resistir ao Medo, Pânico, manipulação mental e influência da Disformidade."
      ],
      "low": [
        "Espírito Vulnerável",
        "Desvantagem nesses mesmos testes."
      ]
    }
  ],
  "terrain": {
    "Comum": {
      "cost": 1,
      "def": 0,
      "heal": 0
    },
    "Obstáculos": {
      "cost": 2,
      "def": 1,
      "heal": 0
    },
    "Trincheira": {
      "cost": 2,
      "def": 2,
      "heal": 1
    },
    "Difícil": {
      "cost": 3,
      "def": -1,
      "heal": 0
    }
  },
  "actionTypes": {
    "Movimento": "Deslocamento e mobilidade.",
    "Magia": "Conjuração defensiva, curativa ou de suporte.",
    "Ataque": "Ação ofensiva, inclusive magia ofensiva.",
    "Social": "Comando e interações sociais.",
    "Utilidade": "Suporte convencional e equipamentos.",
    "Passiva": "Efeito permanente ou automático; não consome ação.",
    "Reação": "Uma por turno, conforme gatilho; não consome Ataque."
  },
  "actionIcons": {
    "Movimento": "M5 3H17V14L24 18V23H3V16L5 12Z M3 20H24 M7 7H14 M7 10H14",
    "Magia": "M12 2C15 7 21 10 21 16A9 9 0 0 1 3 16C3 12 6 9 8 6C7 12 12 13 12 2Z",
    "Ataque": "M4 20L20 4M15 4H20V9M3 16L8 21M3 21L6 18",
    "Social": "M12 3A4 4 0 1 0 12 11A4 4 0 1 0 12 3 M3 21V18Q3 13 12 13Q21 13 21 18V21Z",
    "Utilidade": "M21 3L16 8L12 4L8 8L10 12L3 19L5 21L12 14L16 16L20 12L16 8",
    "Passiva": "M2 19H22M5 16A7 7 0 0 1 19 16M12 2V6M3 7L6 10M21 7L18 10M1 13H4M20 13H23",
    "Reação": "M9 10 4 15l5 5M4 15h10a6 6 0 0 0 0-12"
  },
  "actionMap": {
    "Táticas de Assalto": "Utilidade",
    "Armadura do Desprezo": "Utilidade",
    "Engenharia de Campo": "Utilidade",
    "Protocolo de Invasão": "Utilidade",
    "Sobrecarga": "Utilidade",
    "Marca do Caçador": "Utilidade",
    "Medicina de Campo": "Utilidade",
    "Análise Biológica": "Utilidade",
    "Estimulante Experimental": "Utilidade",
    "O Preço do Poder": "Magia",
    "Passos Fantasma": "Movimento",
    "Voz de Comando": "Social",
    "Siga Meu Exemplo": "Social",
    "CQC": "Ataque",
    "Estalo Pedrilhante": "Ataque",
    "Flechalma Pedrilhante": "Ataque",
    "Lançalma Pedrilhante": "Ataque",
    "Dobra Elemental": "Ataque",
    "Tempestade Elemental": "Ataque",
    "Luz Punitiva": "Ataque",
    "Estrangulamento da Força": "Ataque",
    "Relâmpagos da Força": "Ataque",
    "Contemplação da Ruína": "Ataque",
    "Maldição do Espírito Máquina": "Ataque",
    "Romper Alma": "Ataque",
    "Sangue da Carnificina": "Ataque",
    "Alimentar-se da Dor": "Ataque",
    "Cinese": "Magia",
    "Escudo Pedrilhante": "Magia",
    "Revestimento Elemental": "Magia",
    "Acalentar": "Magia",
    "Bênção": "Magia",
    "Escudo de Graça": "Magia",
    "Impulso da Força": "Magia",
    "Meditação": "Magia",
    "Truque da Mente": "Magia",
    "Pacto Sombrio": "Magia",
    "Fiel Escudeiro": "Passiva",
    "Bênção Caótica": "Passiva",
    "Ódio Absoluto": "Passiva",
    "Limites da Mente": "Passiva",
    "Lore — Xenos": "Passiva",
    "Não Conhecerão Medo": "Passiva",
    "WAAAGH!!": "Passiva",
    "Protocolos de Reanimação": "Passiva",
    "Por Meus Irmãos": "Passiva",
    "Serviço Militar": "Passiva",
    "Herança Psíquica": "Passiva",
    "Elo Primal": "Passiva",
    "Proteção do Deus Risonho": "Passiva",
    "Força dos Caídos": "Passiva",
    "Supremacia Psíquica": "Passiva",
    "Perfeição Genética": "Passiva",
    "Mercador Nato": "Passiva",
    "Auge Físico": "Passiva",
    "Fragilidade": "Passiva",
    "Intelecto Superior": "Passiva",
    "Raciocínio Limitado": "Passiva",
    "Espírito Inabalável": "Passiva",
    "Espírito Vulnerável": "Passiva",
    "Culto da Máquina": "Utilidade",
    "Poder da Crença": "Utilidade",
    "Escudo Psiônico": "Magia",
    "Protocolo Adaptativo": "Utilidade",
    "Carne Imperecível": "Magia",
    "Destino Distorcido": "Magia",
    "Perfeição Antinatural": "Magia",
    "Camaradagem": "Passiva",
    "Sangue Nobre": "Passiva",
    "Submundo": "Passiva",
    "Fonte Confiável": "Utilidade",
    "Olho para Negócios": "Passiva",
    "Mãos à Obra": "Passiva",
    "Irmãos de Fé": "Social",
    "Pioneiro": "Passiva",
    "Filho das Estrelas": "Passiva",
    "Espetáculo": "Passiva",
    "Insubmisso": "Passiva",
    "Identidade Falsa": "Passiva",
    "Etiqueta": "Passiva",
    "Conhecimento da Presa": "Passiva",
    "Juramento": "Passiva",
    "Por Conta Própria": "Utilidade"
  },
  "conditions": {
    "Sangramento": [
      "Física",
      true,
      "1 de dano por stack ao final do turno, ignorando Mitigação. Até tratamento."
    ],
    "Fraturado": [
      "Física",
      true,
      "Reduz Corpo em 1 passo por stack, até tratamento."
    ],
    "Atordoado": [
      "Física",
      false,
      "Não realiza ações voluntárias; passivas continuam funcionando."
    ],
    "Imobilizado": [
      "Física",
      false,
      "Não realiza ações de Movimento."
    ],
    "Derrubado": [
      "Física",
      false,
      "−1 de Defesa; gasta 2 pontos de Movimento para levantar."
    ],
    "Cego": [
      "Física",
      true,
      "Reduz em 1 passo por stack os dados de testes que dependam da visão."
    ],
    "Envenenado": [
      "Física",
      true,
      "1 de dano por stack ao final do turno, ignorando Mitigação. Até tratamento ou fim do efeito."
    ],
    "Medo": [
      "Mental",
      true,
      "Reduz Emoção em 1 passo por stack. Não se aproxima voluntariamente da fonte; com 3 ou mais stacks, gasta todos os recursos possíveis para fugir. Geralmente causa Dano Moral."
    ],
    "Pânico": [
      "Mental",
      false,
      "Rola 1d6 junto a cada teste; descarta resultados inferiores ao Dado de Pânico. O d6 não soma ao teste. Ao obter 6, termina a condição. Também conta para críticos positivos e negativos."
    ],
    "Confuso": [
      "Mental",
      true,
      "Reduz Mente em 1 passo por stack e impede conjurações."
    ],
    "Desmoralizado": [
      "Mental",
      false,
      "Perde 1 de Moral sempre que falha em um teste."
    ],
    "Enfurecido": [
      "Mental",
      false,
      "Prioriza ações ofensivas; +1 de dano corpo a corpo e −2 de Defesa."
    ],
    "Encantado": [
      "Mental",
      false,
      "Não pode atacar quem o encantou e deve se aproximar dele."
    ],
    "Em Chamas": [
      "Ambiental",
      true,
      "1 de dano por stack ignorando Mitigação e 1 de Dano Moral por stack ao final do turno. Pode gastar 3 pontos de Movimento para apagar as chamas."
    ],
    "Congelado": [
      "Ambiental",
      true,
      "−2 de Movimento e −1 de Defesa por stack. Se não houver mais Movimento para perder, perde o turno inteiro."
    ],
    "Lentidão": [
      "Ambiental",
      true,
      "−2 de Movimento por stack. Se não houver mais Movimento para perder, fica Atordoado."
    ],
    "Sufocado": [
      "Ambiental",
      false,
      "1 de dano por turno que ignora Mitigação enquanto não puder respirar."
    ],
    "Irradiado": [
      "Ambiental",
      false,
      "Impede cura convencional e causa 1 de dano por turno que ignora Mitigação."
    ],
    "Corroído": [
      "Ambiental",
      false,
      "Perde 1 de Mitigação ao final do turno, mínimo zero; restauração por tratamento ou reparação."
    ]
  },
  "weaponCategories": {
    "RS": "Ranged — Simples",
    "RE": "Ranged — Especiais",
    "RH": "Ranged — Heavy Weapons",
    "MS": "Melee — Simples",
    "MM": "Melee — Marciais"
  },
  "weaponSlots": {
    "RS": 3,
    "RE": 2,
    "RH": 1,
    "MS": 3,
    "MM": 2
  },
  "weapons": {
    "Handgun": {
      "cat": "RS",
      "damage": 4,
      "range": 2,
      "ammo": 6,
      "hands": 1,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "Empunhadura dupla: Mente d6; dois testes separados, −1 passo de mira. Combinar com Disparo Duplo permite quatro tiros, −2 passos.",
      "tech": "cin"
    },
    "Handgun de Laser": {
      "cat": "RS",
      "damage": 4,
      "range": 1,
      "ammo": "∞",
      "hands": 1,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "Empunhadura dupla, inclusive com Handgun convencional; sem recarga.",
      "tech": "laser"
    },
    "SMG": {
      "cat": "RS",
      "damage": 4,
      "range": 3,
      "ammo": 5,
      "hands": 2,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "",
      "tech": "cin"
    },
    "Rifle de Assalto": {
      "cat": "RS",
      "damage": 6,
      "range": 4,
      "ammo": 4,
      "hands": 2,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "",
      "tech": "cin"
    },
    "Fuzil": {
      "cat": "RS",
      "damage": 8,
      "range": 6,
      "ammo": 3,
      "hands": 2,
      "attr": "Corpo",
      "req": 6,
      "attacks": 1,
      "ability": "",
      "tech": "cin"
    },
    "Fuzil de Laser": {
      "cat": "RS",
      "damage": 6,
      "range": 6,
      "ammo": "∞",
      "hands": 2,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "Sem recarga.",
      "tech": "laser"
    },
    "Espingarda": {
      "cat": "RS",
      "damage": 10,
      "range": 2,
      "ammo": 3,
      "hands": 2,
      "attr": "Corpo",
      "req": 6,
      "attacks": 1,
      "ability": "",
      "tech": "cin"
    },
    "Arco/Besta": {
      "cat": "RS",
      "damage": 6,
      "range": 5,
      "ammo": "Inventário",
      "hands": 2,
      "attr": "",
      "req": 4,
      "attacks": 1,
      "ability": "Cada disparo consome flecha ou virote; pode recuperar gratuitamente projéteis alojados no inimigo ao chegar até ele.",
      "tech": ""
    },
    "Fuzil de Precisão": {
      "cat": "RE",
      "damage": 12,
      "range": 12,
      "ammo": 3,
      "hands": 2,
      "attr": "Mente",
      "req": 6,
      "attacks": 1,
      "ability": "Set Up: não pode mover-se e disparar no mesmo turno.",
      "tech": "cin"
    },
    "LMG": {
      "cat": "RE",
      "damage": 6,
      "range": 5,
      "ammo": 12,
      "hands": 2,
      "attr": "Corpo",
      "req": 8,
      "attacks": 12,
      "ability": "Full Auto: quantos disparos desejar, limitados pela munição; cada disparo adicional reduz o dado de mira em mais um passo (mínimo d4). Testes independentes.",
      "tech": "cin"
    },
    "Lança-Granadas": {
      "cat": "RE",
      "damage": 6,
      "range": 6,
      "ammo": "Inventário",
      "hands": 2,
      "attr": "Mente",
      "req": 6,
      "attacks": 1,
      "ability": "Impacto Direto: consome granada do inventário; acerto direto causa 1d6 antes da explosão; erro também erra a explosão. Pode disparar no chão, causando só os efeitos da granada.",
      "tech": ""
    },
    "Lança-Foguetes": {
      "cat": "RE",
      "damage": 12,
      "range": 6,
      "ammo": 1,
      "hands": 2,
      "attr": "Corpo",
      "req": 8,
      "attacks": 1,
      "ability": "Quebra de Blindagem: após o dano, reduz até 2 de Mitigação atual até fim do combate, sem dívida abaixo de zero. Dano Colateral: oito quadrados adjacentes recebem metade do dano rolado após crítico, antes da Mitigação, arredondada para baixo; cada alvo aplica sua Mitigação.",
      "tech": ""
    },
    "Melta": {
      "cat": "RE",
      "damage": 12,
      "range": 2,
      "ammo": 1,
      "hands": 2,
      "attr": "Corpo",
      "req": 6,
      "attacks": 1,
      "ability": "Antiblindagem: acerto contra veículo é crítico ×2; crítico natural contra veículo recebe +1 ao multiplicador. Dispara Promethium.",
      "tech": ""
    },
    "Rifle de Plasma": {
      "cat": "RE",
      "damage": 8,
      "range": 6,
      "ammo": 3,
      "hands": 2,
      "attr": "Emoção",
      "req": 8,
      "attacks": 1,
      "ability": "Plasma: ignora 1 de Mitigação. Sobrecarga: ignora toda Mitigação; role d6, em 6 explode, causa dano máximo ao portador e quebra.",
      "tech": "plasma"
    },
    "Lança-Chamas": {
      "cat": "RE",
      "damage": 4,
      "range": 3,
      "ammo": 4,
      "hands": 2,
      "attr": "Emoção",
      "req": 6,
      "attacks": 1,
      "ability": "Incinerar: linha de três quadrados; alvos atingidos recebem dano e Em Chamas I.",
      "tech": ""
    },
    "Canhão": {
      "cat": "RH",
      "damage": 12,
      "range": 6,
      "ammo": 2,
      "hands": 2,
      "attr": "Corpo",
      "req": 10,
      "attacks": 1,
      "ability": "Bombardeio: ignora bônus de Defesa de terreno; acerto aplica Derrubado e Fraturado I.",
      "tech": "cin"
    },
    "Lança-Chamas Pesado": {
      "cat": "RH",
      "damage": 6,
      "range": 3,
      "ammo": 4,
      "hands": 2,
      "attr": "Corpo",
      "req": 8,
      "attacks": 1,
      "ability": "Incinerar Pesado: cone 1/3/5, nove quadrados; dano integral e Em Chamas I nos alvos atingidos.",
      "tech": ""
    },
    "Canhão de Melta": {
      "cat": "RH",
      "damage": 12,
      "range": 2,
      "ammo": 2,
      "hands": 2,
      "attr": "Corpo",
      "req": 10,
      "attacks": 1,
      "ability": "Antiblindagem como Melta; Feixe Expandido: cone 1/3, quatro quadrados.",
      "tech": ""
    },
    "Canhão de Plasma": {
      "cat": "RH",
      "damage": 12,
      "range": 6,
      "ammo": 2,
      "hands": 2,
      "attr": "Emoção",
      "req": 10,
      "attacks": 1,
      "ability": "Plasma: ignora 1 de Mitigação. Sobrecarga Pesada: ignora toda Mitigação e causa dano integral em cruz de cinco quadrados; d6=6 explode, causa dano máximo ao portador e quebra. Não ignora cobertura.",
      "tech": "plasma"
    },
    "Canhão de Laser": {
      "cat": "RH",
      "damage": 10,
      "range": 6,
      "ammo": 3,
      "hands": 2,
      "attr": "Corpo",
      "req": 10,
      "attacks": 1,
      "ability": "Feixe Perfurante: dano integral em linha de seis quadrados; ignora 1 de Mitigação de cada alvo.",
      "tech": "laser"
    },
    "Canhão Gravitacional": {
      "cat": "RH",
      "damage": 8,
      "range": 6,
      "ammo": 3,
      "hands": 2,
      "attr": "Mente",
      "req": 10,
      "attacks": 1,
      "ability": "Colapso Gravitacional: acerto contra alvo de N>1 quadrados é crítico ×N; +1 por quadrado além do segundo. Não garante acerto.",
      "tech": ""
    },
    "Desarmado": {
      "cat": "MS",
      "damage": 1,
      "range": 1,
      "ammo": null,
      "hands": 0,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "Dano fixo de 1.",
      "tech": ""
    },
    "Faca": {
      "cat": "MS",
      "damage": 4,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "",
      "tech": ""
    },
    "Bastão": {
      "cat": "MS",
      "damage": 6,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "",
      "tech": ""
    },
    "Cajado": {
      "cat": "MS",
      "damage": 6,
      "range": 2,
      "ammo": null,
      "hands": 2,
      "attr": "Mente",
      "req": 6,
      "attacks": 1,
      "ability": "Canalizador: +1 Mana máxima enquanto equipado.",
      "tech": ""
    },
    "Machadinha": {
      "cat": "MS",
      "damage": 6,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "",
      "tech": ""
    },
    "Facão": {
      "cat": "MS",
      "damage": 6,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "",
      "req": 4,
      "attacks": 2,
      "ability": "",
      "tech": ""
    },
    "Lança": {
      "cat": "MS",
      "damage": 8,
      "range": 2,
      "ammo": null,
      "hands": 2,
      "attr": "Corpo",
      "req": 6,
      "attacks": 1,
      "ability": "",
      "tech": ""
    },
    "Espada": {
      "cat": "MM",
      "damage": 8,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "Corpo",
      "req": 6,
      "attacks": 2,
      "ability": "",
      "tech": ""
    },
    "Rapieira": {
      "cat": "MM",
      "damage": 6,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "Mente",
      "req": 6,
      "attacks": 2,
      "ability": "",
      "tech": ""
    },
    "Machado de Guerra": {
      "cat": "MM",
      "damage": 10,
      "range": 1,
      "ammo": null,
      "hands": 2,
      "attr": "Corpo",
      "req": 8,
      "attacks": 1,
      "ability": "",
      "tech": ""
    },
    "Espada de Duas Mãos": {
      "cat": "MM",
      "damage": 12,
      "range": 1,
      "ammo": null,
      "hands": 2,
      "attr": "Corpo",
      "req": 10,
      "attacks": 1,
      "ability": "",
      "tech": ""
    },
    "Martelo de Guerra": {
      "cat": "MM",
      "damage": 12,
      "range": 1,
      "ammo": null,
      "hands": 2,
      "attr": "Corpo",
      "req": 10,
      "attacks": 1,
      "ability": "Impacto Esmagador: ignora 1 de Mitigação.",
      "tech": ""
    },
    "Alabarda": {
      "cat": "MM",
      "damage": 10,
      "range": 2,
      "ammo": null,
      "hands": 2,
      "attr": "Corpo",
      "req": 8,
      "attacks": 1,
      "ability": "",
      "tech": ""
    },
    "Chicote": {
      "cat": "MM",
      "damage": 6,
      "range": 3,
      "ammo": null,
      "hands": 1,
      "attr": "Emoção",
      "req": 8,
      "attacks": 2,
      "ability": "Flagelação: cada acerto causa também 1 de Dano Moral.",
      "tech": ""
    },
    "Motosserra": {
      "cat": "MM",
      "damage": 10,
      "range": 1,
      "ammo": null,
      "hands": 2,
      "attr": "Corpo",
      "req": 8,
      "attacks": 1,
      "ability": "Dilacerar: se atacar sem se mover no turno, ignora toda Mitigação.",
      "tech": ""
    },
    "Espada Energizada": {
      "cat": "MM",
      "damage": 8,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "Corpo",
      "req": 6,
      "attacks": 2,
      "ability": "Campo de Energia: ignora 1 de Mitigação. Sobrecarga: ignora toda Mitigação; d6=6 explode, causa dano máximo ao portador e quebra.",
      "tech": ""
    },
    "Punho de Energia": {
      "cat": "MM",
      "damage": 12,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "Corpo",
      "req": 10,
      "attacks": 1,
      "ability": "Antiblindagem como Melta. Sobrecarga: ignora toda Mitigação; d6=6 explode, causa dano máximo ao portador e quebra.",
      "tech": ""
    },
    "Sabre de Luz": {
      "cat": "MM",
      "damage": 20,
      "range": 1,
      "ammo": null,
      "hands": 1,
      "attr": "Mente",
      "req": 12,
      "attacks": 2,
      "ability": "Deflexão (Reação): ao sofrer ataque laser/plasma, faça teste de ataque; se igualar ou superar Defesa do atacante, devolve o disparo original. Psyker pode usar atributo favorecido pertinente em vez de Mente; especialização a definir. Única exceção de dano d20.",
      "tech": ""
    }
  },
  "upgrades": {
    "Mira Laser": "Mira +1 passo.",
    "Mira Telescópica": "Alcance +1.",
    "Carregador Estendido": "Munição +1.",
    "Baioneta": "Ataque como Faca em arma Ranged de duas mãos, exceto Heavy.",
    "Bolter Rounds": "Dano +1 passo; requisito +1 passo (Corpo d6 se nenhum). Apenas disparos cinéticos.",
    "Hot Shot": "Ignora 1 ponto de Mitigação adicional; apenas laser.",
    "Silenciador": "Disparo não revela posição. Incompatível com lançadores de granada/foguete, arco/besta, espingarda, lança-chamas e Heavy.",
    "Mira Térmica": "Testes de detecção pela visão +1 passo.",
    "Compensador": "Uma vez por combate, rerrole teste de ataque fracassado."
  }
};
