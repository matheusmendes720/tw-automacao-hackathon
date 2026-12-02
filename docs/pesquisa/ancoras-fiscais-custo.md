# Âncoras fiscais e de custo — o que uma oficina industrial precisa e quanto custa

> Dossiê de fontes abertas. Responde a duas perguntas que o pitch vai ter de responder:
> **que obrigações uma fábrica deste porte tem por mês** e **quanto custa a mão de obra
> que o produto substitui ou liberta**. Nenhuma delas se responde com opinião.
>
> Notação: **[obs]** = verificado na fonte primária; **[inf]** = leitura nossa, a confirmar;
> **[LACUNA]** = não sabemos. Fontes acedidas em **01/12/2026**.

## TL;DR — decisão em minutos

1. **Três premissas do pitch estavam erradas** e estão corrigidas aqui: o CNAE 2731-7/00
   é de *aparelhos e equipamentos para distribuição e controle de energia eléctrica* (não
   refrigeração); o Decreto 11.563/2023 **não** revogou a ECD (é do Banco Central); e a
   LC 190/2022 **não** alterou a competência do ISS (é a LC 214/2025).
2. **A obrigação mensal que a rotina fiscal da TW executa** é a apuração de
   tributos com a EFD ICMS/IPI e, se aplicável, a DCTFWeb — não um "set fiscal" legal:
   o termo é de mercado. O vocabulário legal é *obrigações acessórias* e
   *escrituração fiscal*. **[inf]**
3. **O número-âncora que faltava:** um assistente administrativo custa cerca de
   **R$ 2.268/mês** com encargos (salário R$ 1.771,69 + 28% de INSS e FGTS). É esse o
   valor que o produto tem de bater — e é o valor de quem a TW teria de contratar para
   fazer a administração que hoje faz uma pessoa a mais. **[obs] + [inf]**
4. **O custo de mexer no ERP é oficial e mensurável:** a Portaria SGD/MGI nº 750/2023
   fixa custo unitário de referência para desenvolvimento e sustentação de software.
   Derivado: **R$ 41–98 por hora** de customização, conforme o perfil. **[obs] + [inf]**
5. **Três limites duros que o desenho tem de respeitar:** o produto **não emite** NF-e
   em nome próprio (exposição de assinatura e de autorização de uso), **não recalcula**
   tributo sem tabela versionada (NCM, CEST, CFOP e a reforma de 2026 mudam por norma),
   e **não é o contabilista responsável** (ECD e ECF exigem contador com CRC).

---

## 1. As obrigações que uma fábrica deste porte tem por mês

| Obrigação | Base legal | Quem faz | Quando | O que quebra se atrasar |
|---|---|---|---|---|
| PGDAS-DIMEI (Simples) | LC 123/06; Res. CGSN 140/2018 | contador / escritório | mensal, dia 20 | não recolhe o DAS; multa |
| DCTFWeb (Lucro Real/Presumido) | IN RFB 2.237/2024 (red. IN 2.248/2025) | contador | mensal, último dia útil do mês seguinte | perde compensação de créditos; autuação |
| Apuração do ICMS + EFD ICMS/IPI | RICMS/SP arts. 87, 90, 202, 213-216 | escritório fiscal | mensal, por estabelecimento | divergência de apuração; autuação |
| Livros fiscais (entradas, saídas, produção/estoque, IPI) | RICMS/SP arts. 213-216 | escritório fiscal | contínuo; encerrado no fim do período de apuração | auto de infração por escrituração irregular |
| NF-e (modelo 55) — mercadoria | RICMS/SP art. 124; IN RFB 1.863/2018 | vendas / escritório | por operação | documento sem validade jurídica |
| NFS-e padrão nacional — serviços | LC 116/03 (itens 14.01/14.02); padrão nacional obrigatório desde jan/2026 | escritório fiscal | por operação | autuação municipal |
| ECD — livros contábeis | IN RFB 2.003/2021, art. 3º §1º I; art. 5º (red. IN 2.142/2023) | contador | anual, último dia útil de junho do ano seguinte | rejeição do arquivo; autuação |
| ECF | IN RFB 2.004/2021, art. 3º | contador | anual, último dia útil de julho do ano seguinte | autuação |
| CBS/IBS 2026 na NF-e | LC 214/2025, arts. 343, 346, 348 | escritório fiscal | desde jan/2026 | NF-e sem os campos: documento não conforme |

**Duas leituras que o design tem de absorver:**

- Os **livros fiscais são por estabelecimento** e os modelos são **1/1-A** (entradas),
  **2/2-A** (saídas), **3** (produção e estoque) e **8** (apuração do IPI) — RICMS/SP art. 213.
  **[obs]** Os números *41* e *51* não são modelos de livro em São Paulo: aparecem no layout
  do arquivo **SINTEGRA** (Convênio 57/95), não em livro da SEFAZ-SP. **[inf]**
- **Guarda de 5 anos** para livros e documentos fiscais (RICMS/SP arts. 202 e 230, via
  RC 24860/2021), ou até decisão definitiva em processo pendente. **[obs]**

**Porquê isto interessa ao produto:** o registo que o PAUTA faz é, no fundo, o que
alimenta esta rotina. Se a rotina quebra quando a política muda, o registo tem de
**mostrar a diferença** — o que mudou, desde quando, e quem autorizou. É o que a
versão da rotina no cockpit tem de fazer.

---

## 2. Por que o ERP contratado trava a operação

1. **A parametrização fiscal é o núcleo do ERP, não um extra.** O configurador de
   tributos e a geração do livro fiscal são o alicerce do motor fiscal do ERP — o que
   significa que mexer lá é mexer no motor. **[obs]**, com fonte de fabricante.
2. **Os livros e as apurações saem do ERP.** A EFD ICMS/IPI tem blocos de controle de
   produção e estoque e de inventário físico: o ERP é o gerador natural do arquivo.
   **[obs]**
3. **Emitir exige credenciamento, homologação do emissor e certificado ICP-Brasil da
   empresa.** Uma customização que mexe no emissor entra no circuito de homologação da
   SEFAZ-SP, cujo teste é *"não obrigatório, mas fortemente recomendado"*. **[obs]**
4. **A NFS-e padrão nacional virou mudança obrigatória de interface municipal** em
   jan/2026: até ago/2025 havia 1.463 municípios com convênio assinado e 291 em uso
   efetivo — cada município é um destino a homologar. **[obs]**
5. **A reforma tributária torna o ERP um ativo que se actualiza todos os anos.** Com
   CBS 0,9% e IBS 0,1% em 2026 e compensação de PIS/Cofins, a NF-e ganha campos
   obrigatórios novos: um emissor desatualizado produz documento não conforme.
   **[obs]**

**A consequência de desenho, que é o que interessa:** a customização do ERP é
caríssima, lenta e contractualmente pesada — e o produto **não pode depender dela**.
Logo: o ERP entra por **ficheiro**, e a automação que importa (orçamento, reserva,
expedição, portões) acontece **fora** dele.

---

## 3. As âncoras de custo

| Item | Valor | Unidade | Ano | Obs/inf |
|---|---|---|---|---|
| Salário mínimo nacional | R$ 1.621,00 | mês | 2026 | [obs] |
| Assistente Administrativo (CBO 4110-10) | R$ 1.771,69 | mês | 2026 | [obs] |
| Auxiliar de Escritório (CBO 4110-05) | R$ 1.809,21 | mês | 2026 | [obs] |
| Encargos patronais (INSS 20% + FGTS 8%) | 28% | sobre a folha | 2026 | [obs] |
| **Custo mensal do assistente administrativo, com encargos** | **≈ R$ 2.268** | mês | 2026 | [inf] (1.771,69 × 1,28) |
| Desenvolvedor de Software Pleno (custo unitário de referência) | R$ 10.713,73 | mês | 2026 | [obs] |
| Desenvolvedor de Software Sênior / Júnior | R$ 15.750,00 / R$ 6.500,00 | mês | 2026 | [obs] |
| Arquiteto de Software Pleno | R$ 12.073,70 | mês | 2026 | [obs] |
| Analista de Negócios Pleno | R$ 8.744,98 | mês | 2026 | [obs] |
| **Custo-hora de customização (derivado)** | **R$ 41 (Júnior) a R$ 98 (Sênior)** | hora | 2026 | [inf] — a jornada de 160 h é premissa nossa, não da Portaria |
| Métrica oficial de cobrança de software | HST — Horas de Serviço Técnico (1 UST = 1 h) | — | 2023+ | [obs] |
| Remuneração média — fabricação de máquinas e equipamentos de uso geral | R$ 4.773,61 | mês/trabalhador | 2025 | [inf] fonte setorial, não oficial |

**A leitura que fecha o business case:**

> A customização do ERP custa **R$ 41 a R$ 98 por hora** — contra um administrativo interno
> a cerca de **R$ 14 por hora útil** (R$ 2.268/mês em 160 h). A customização é 3 a 7 vezes
> mais cara por hora. Mas a comparação honesta não é essa: **a customização resolve um
> problema que o administrativo não resolve por contrato** — o prazo e a conformidade.
> Por isso o argumento do produto não é *"é mais barato que o ERP"*; é *"devolve a uma
> pessoa o trabalho que só ela faz, e torna o resto auditável"*. **[inf]**

**O número que ainda falta** (e que a pré-banca tem de devolver): quantos minutos por OS
vão hoje no orçamento, na reserva, na expedição e na rotina fiscal. Sem ele, o R$ 2.268
é um alvo, não um ganho. **[LACUNA]**

---

## 4. O que o produto tem de fazer, guardar e assinar

**Guardar e assinar:**

- Assinatura electrónica qualificada por certificado **ICP-Brasil** (Lei 14.063/2020 e
  MP 2.200-2/2001). A NF-e só vale com assinatura **e** autorização de uso da
  administração tributária **antes** do facto gerador. **[obs]**
- Guarda por **5 anos** de livros e documentos fiscais, e o mesmo espelho para o digital.
  **[obs]**
- Retenção de: XML de NF-e e NFS-e, recibos de autorização, arquivos EFD/DCTF/ECD/ECF com
  comprovantes de transmissão, cadastro de participantes, de produtos e as tabelas de
  NCM, CEST e CFOP. **[obs]**

**O que tem de ser interfaceado** (e não tem de ser o primeiro incremento): SEFAZ-SP e o
ambiente nacional de NFS-e; RFB/SPED (EFD, DCTFWeb, ECD, ECF); e-Social; e o ERP como
origem do dado de estoque e de produção. **[obs]**

**O que NÃO deve fazer:**

- **Não emitir NF-e em nome próprio** sem integração homologada: o produto não é o
  signatário nem o portador do certificado. Emitir por conta própria cria exposição
  de assinatura e de autorização de uso. **[obs]**
- **Não recalcular tributo sem cobertura de tabela versionada**: NCM, CEST, CFOP, os
  campos IBS/CBS de 2026 e as regras municipais mudam por norma, e a compatibilidade
  exige data de vigência. **[obs]**
- **Não ser o contabilista responsável**: ECD e ECF exigem contador com CRC. O produto é
  ferramenta de apoio, não responsável legal. **[obs]**

---

## 5. Correções de premissa (importante)

| A premissa | O que é | Fonte |
|---|---|---|
| *"CNAE 2731-7/00 é refrigeração"* | **Falso.** É *fabricação de aparelhos e equipamentos para distribuição e controle de energia eléctrica*; a descrição inclui *casas e cabines de força, quadros de comando e distribuição* — o que cobre a linha de quadros, mas **não** skids de bombeamento. | CONCLA/IBGE **[obs]**; a divergência de CNAE para skids é **[inf]** |
| *"O Decreto 11.563/2023 revogou a ECD"* | **Falso.** É o decreto do Banco Central sobre activos virtuais. A ECD está **vigente** (IN RFB 2.003/2021, *multivigente*), alterada pela IN RFB 2.142/2023. | Planalto e normas.receita **[obs]** |
| *"A LC 190/2022 mudou a competência do ISS"* | **Falso.** Altera a LC 87/96 (Kandir) para o ICMS interestadual a consumidor final. A competência do ISS foi alterada pela LC 157/2016 e, em 2025, pela **LC 214/2025**. | Planalto **[obs]** |

---

## 6. Lacunas e riscos

1. **O CNAE real da empresa é uma lacuna:** 2731-7/00 cobre quadros, não skids de
   bombeamento. Confirmação necessária — muda o anexo do Simples, o IPI e o conteúdo
   da EFD. **[LACUNA]**
2. **Não existe base oficial que quantifique o tempo perdido em rotinas manuais.** O que
   existe é o uso de ERP por porte de empresa (TIC Empresas, Cetic/IBGE). Por isso o
   business case tem de se ancorar no **custo-âncora** (o salário), não em *"tempo
   perdido"*. **[LACUNA]**
3. **"Setor fiscal" não é termo legal** — é linguagem de mercado. O vocabulário legal é
   *obrigações acessórias* e *escrituração fiscal*. **[inf]**
4. **A conversão para hora depende da jornada usada pelo órgão comprador**: com 120 h
   em vez de 160 h, o custo-hora sobe cerca de 33%. **[inf]**
5. **e-Social** não foi verificado em detalhe nesta ronda. **[LACUNA]**

---

## Sources

Todas acedidas em **01/12/2026**.

1. CNAE 2731-7/00 (descrição oficial) — https://concla.ibge.gov.br/busca-online-cnae.html?subclasse=2731700&view=subclasse
2. RICMS/SP art. 213 (livros fiscais) — https://legislacao.fazenda.sp.gov.br/Paginas/art213.aspx · arts. 214-216 — https://legislacao.fazenda.sp.gov.br/Paginas/art216.aspx · texto integral — https://legislacao.fazenda.sp.gov.br/Paginas/textoricms.aspx
3. RC 24860/2021 (guarda de 5 anos; arts. 202 e 230) — https://legislacao.fazenda.sp.gov.br/Paginas/RC24860_2021.aspx · RC 17273/2018 (EFD) — https://legislacao.fazenda.sp.gov.br/Paginas/RC17273_2018.aspx
4. SEFAZ-SP: credenciamento NF-e — https://www.fazenda.sp.gov.br/nfe/credenciamento.asp · Guia Prático EFD v2.0.16 — https://www.fazenda.sp.gov.br/sped/downloads/GUIA_PRATICO_EFD_Versao2.0.16.pdf
5. IN RFB 2.003/2021 (ECD) — https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=114965 · IN RFB 2.142/2023 — http://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=130917 · IN RFB 2.004/2021 (ECF) — https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=114966 · IN RFB 2.237/2024 (DCTFWeb) — https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=141910
6. ECD (prazo e obrigadas) — https://www.gov.br/pt-br/servicos/entregar-escrituracao-contabil-digital · PGDAS (dia 20) — https://www.gov.br/pt-br/servicos/declarar-apuracoes-mensais-do-simples-nacional
7. LC 116/03 — https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm · LC 190/2022 (Kandir) — https://www.planalto.gov.br/ccivil_03/Leis/LCP/Lcp190.htm · LC 214/2025 — https://www.planalto.gov.br/ccivil_03/Leis/LCP/Lcp214.htm · Decreto 11.563/2023 (Banco Central) — https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/decreto/d11563.htm
8. NFS-e padrão nacional obrigatória — https://www.gov.br/fazenda/pt-br/assuntos/noticias/2025/agosto/a-partir-de-janeiro-de-2026-a-nota-fiscal-de-servico-eletronica-nfs-e-sera-obrigatoria
9. Portaria SGD/MGI nº 750/2023 (tabela de custos unitários de referência) — https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-servicos-de-desenvolvimento-manutencao-e-sustentacao-de-software/portaria-sgd-mgi-no-750-de-20-de-marco-de-2023
10. Salário mínimo 2026 (Decreto 12.797/2025) — https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12797.htm · tabelas salariais MTE — https://mediador.trabalho.gov.br/sistemas/mediador/imagemAnexo/MR080225_20252025_12_29T13_43_23.pdf · CBO — https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/cbo
11. Dados setoriais por CNAE (RFB, xlsx) — https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/estudos/pessoas-juridicas-por-setor/estudos-setoriais-das-pessoas-juridicas/dados-setoriais-2024
