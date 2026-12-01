# AVISO — todos os direitos reservados**PAUTA — Plano de Produção e Prazos.** Equipa CADEIA.Todo o conteúdo desta publicação — código-fonte, desenho, texto, diagramas, dados e aapresentação do pitch — é propriedade da equipa que o desenvolveu e está protegido por**todos os direitos reservados**.## O que é permitido- **Ler** e **estudar** os artefactos.- **Executar** o protótipo, os diagramas e o gerador de dados, localmente e offline.- **Prototipar** a partir do que está publicado, para fins internos ou de avaliação.## O que não é permitido- Republicar, redistribuir ou mirrorar o conteúdo, no todo ou em parte.- Usar o código, o desenho ou o texto em produtos ou serviços com fins comerciais.- Remover ou alterar este aviso.## PorquêO material do cliente e as exigências de sigilo do concurso (cláusula 5.1.f do regulamento)foram retirados do repositório e da publicação. O que fica aqui é o **método** e o**produto**: os artefactos que mostram o raciocínio, com os dados marcados como sintéticos.A cessão de propriedade intelectual das soluções à entidade organizadora e à entidadepatrocinadora é um requisito do regulamento, independente do regime de licença desterepositório: este aviso não a substitui nem a limita.## ContactoPara autorização de reutilização, contacta a equipa pelo canal indicado no pitch.---*Este aviso é parte do artefacto: não o removas.*
## Componentes de terceiros

O pitch inclui uma dependencia externa, versionada no repositorio para que as
paginas 3D abram sem rede:

| Componente | Versao | Licenca | Onde |
|---|---|---|---|
| three.js | r128 | MIT (o banner `SPDX-License-Identifier: MIT` fica no ficheiro) | `docs/pitch/vendor/three.min.js` |
| motor de animacao | maison | codigo do projeto | `docs/pitch/vendor/anim.js` |

O three.js foi copiado da distribuicao oficial sem alteracao, com o banner de
licenca intacto. O motor de animacao substitui o GSAP, que deixou de ser
carregado de CDN.

### Geometria gerada

A figura da motobomba e a geometria que a cena 3D desenha são geradas pelo kit Anatomy
([wheresryan22/anatomy](https://github.com/wheresryan22/anatomy), MIT), instalado como ferramenta
de desenvolvimento — não é uma dependência da página. O que fica versionado aqui é o
**resultado** (`docs/pitch/cena/anatomia-motobomba.js`), não o kit: a página abre sem rede e sem
nada instalado.
