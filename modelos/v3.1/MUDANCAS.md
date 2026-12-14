# O que o Anatomify mudou em relação ao Z-Anatomy

Este arquivo lista tudo o que foi alterado nos modelos 3D do Z-Anatomy para chegar aos
arquivos `.glb` do Anatomify. Ele é citado no `CREDITOS.md`.

**Obra original:** Z-Anatomy – The libre 3D atlas of anatomy (CC BY-SA 4.0),
https://github.com/Z-Anatomy/Models-of-human-anatomy. Cópia usada: o arquivo `Z-Anatomy.zip`
do repositório, obtido em 08/12/2026 (SHA-256
`e029688545627bd0214b269e1063143abb580aad72b2c2445d6d8a9a0d9da736`), com o arquivo
`Startup.blend` dentro (SHA-256 `9f08a17ea0115fed80b2a73ecdf0a1bc2ab2f6956f37c593ce23d513ea35afcd`).
Todo o trabalho foi feito no Blender 5.2.

Desde a v3.1, a orelha média e a orelha interna vêm de outra obra aberta, o OpenEar
(CC BY 4.0). O que foi feito com essas peças está no item 11.

Versão atual: **v3.1, de 14/12/2026**, com 2937 estruturas.

---

## 1. Peças retiradas (não estão nos arquivos `.glb`)

- **Desde 08/12/2026: o que não é anatomia.** Saíram os textos e riscos de rótulos (o
  Z-Anatomy tem 1660 textos e 1561 peças-marcador de rótulo), os planos de corte, as linhas
  e planos de referência, as setas de movimento, as inserções musculares e dois objetos de
  ajuda da cena ("HOW TO ..." e "Take a picture").
- **10/12/2026: orelha interna.** Cóclea e vestíbulo (direito e esquerdo) e os marcadores da
  orelha interna foram apagados.
- **Até a v1 (11/12/2026): peças sem volume ou sem nome legível.** 30 peças que são só linhas ou pontos
  (sem superfície para ver ou tocar), como linhas do bulbo do olho e algumas bainhas de
  tendão, e 3 peças com nome ilegível no próprio Z-Anatomy.
- **12/12/2026: regiões da pele.** Os pedaços de pele por região do corpo não entram
  separados: viraram uma peça só (ver item 5).
- **12/12/2026: substância branca.** 32 peças de substância branca saíram para revisão de
  licença. Na v3, 30 voltaram (ver item 9). Continua fora só a substância branca do
  telencéfalo (direita e esquerda).
- **14/12/2026 (v3): 12 peças por licença**, motivo "origem não comprovada em fonte de uso
  comercial": martelo, bigorna e estribo (direito e esquerdo), membrana timpânica (direita e
  esquerda), nervo coclear (as duas peças) e nervo vestibular (direito e esquerdo).
- **14/12/2026 (v3.1): orelha média.** As malhas do Z-Anatomy de martelo, bigorna, estribo e
  membrana timpânica continuam fora. No lugar delas entraram malhas do OpenEar, com os mesmos
  identificadores (item 11). O nervo coclear e o nervo vestibular continuam fora, com os
  identificadores reservados. O nervo coclear do OpenEar também não foi usado (item 11).

As peças retiradas continuam no arquivo de trabalho e na planilha de nomes, com o
identificador reservado, mas não são exportadas.

## 2. Curvas transformadas em malhas (10/12/2026)

No Z-Anatomy, vasos sanguíneos, nervos, ureteres, uretra e outras estruturas finas são
curvas. O formato glTF não tem curvas, então elas foram convertidas em malhas 3D (tubos).
A conversão usou **resolução 6 ao longo da curva e 1 no contorno**. É uma simplificação:
os tubos ficam com menos faces do que teriam com uma resolução maior. Assim, o modelo fica
leve o bastante para celular. A espessura de cada ponto da curva é a do Z-Anatomy.

## 3. Espessura de 17 vasos ajustada (10/12/2026)

A espessura de 17 vasos sanguíneos foi ajustada para diâmetros de referência de adulto.
Os outros vasos mantêm a espessura do Z-Anatomy. Diâmetro máximo, em mm (os valores ponto a
ponto estão na tabela `calibres_vasos.csv`, que acompanha o pacote do aplicativo):

- artéria pulmonar esquerda: 18
- veias pulmonares superiores e inferiores, direitas e esquerdas: 12
- artéria carótida comum direita: 8
- artérias renais direita e esquerda: 6,5
- veia renal direita: 10
- veia porta do fígado: 12
- veia mesentérica superior, só o tronco: 9
- artérias ilíacas comuns direita e esquerda: 11
- artérias ilíacas externas direita e esquerda: 10
- artérias ilíacas internas direita e esquerda: 7

## 4. Cores (12/12/2026; v3 em 14/12/2026)

- As cores e a transparência de todas as peças foram refeitas, com cores naturais.
- Cada cor virou um material simples (cor, rugosidade e opacidade, sem metal e sem textura).
- Algumas peças são transparentes: fáscias, bolsas sinoviais, dura-máter, ventrículos do
  encéfalo, pleura, omentos, membrana timpânica e partes do olho (córnea, câmara anterior,
  corpo vítreo, cristalino e fibras zonulares).
- Na v3.1, os ossículos da orelha e as peças da orelha interna usam a cor de osso, opacas.
- Os materiais originais do Z-Anatomy não são usados.
- A substância branca tem uma cor só, o creme #E6D3BF (a mesma do corpo caloso e da estria
  terminal), sem brilho próprio. Na v3 ela vale para as 26 peças de substância branca que
  voltaram. O hipotálamo ficou com a cor do tálamo, e três núcleos da medula espinal ficaram
  com a cor dos núcleos do tronco encefálico.

## 5. Pele numa peça só (12/12/2026)

As regiões de pele do Z-Anatomy foram juntadas numa peça só (`skin.glb`), sem espessura.
As emendas entre as regiões foram soldadas (pontos a menos de 0,01 mm). Um buraco de cerca
de 1 cm no alto da cabeça foi fechado com geometria nova. As aberturas naturais ficaram
abertas.

## 6. Peças novas criadas pelo Anatomify (12/12/2026)

Pupilas: um disco preto e fosco na abertura de cada íris (`pupil_l` e `pupil_r`).

## 7. Correção de geometria (12/12/2026)

11 malhas tinham faces repetidas (a mesma face duas vezes). As repetidas foram retiradas sem
mudar a forma. Na exportação, o Blender também descarta pontos soltos, que não pertencem a
nenhuma face.

Em 14/12/2026 (v3), os pontos soltos foram apagados também no arquivo de trabalho, em duas
peças. As faces ficaram idênticas, e a forma não mudou:
- hipotálamo: 13 pontos sem face, e as 4 arestas soltas que ligavam alguns deles. Um desses
  pontos ficava a cerca de 46 cm da peça, o que fazia a caixa da peça medir 477 mm na
  diagonal em vez de 32 mm;
- septo pelúcido: 6 pontos sem face.

Nos arquivos `.glb` a caixa dessas peças já estava certa, porque a exportação descarta esses
pontos. Por isso as outras peças não foram mexidas.

## 8. Nomes, identificadores e sistemas (11/12/2026 a 14/12/2026)

- Cada estrutura recebeu um identificador fixo (`anat_id`), em inglês, com o lado no fim
  (`_l` esquerdo, `_r` direito). Em 12/12/2026, 20 identificadores foram corrigidos, antes da v2.
- Cada estrutura recebeu nomes em português e em inglês.
- As peças foram reorganizadas em sistemas do corpo, um arquivo por sistema. Exemplos:
  cartilagens da laringe passaram para o respiratório, e os tarsos das pálpebras e a orelha
  externa para o sensorial.

## 9. Peças que voltaram na v3 (14/12/2026)

Voltaram ao app 30 peças de substância branca, com o mesmo identificador da v1:
- comissuras anterior, posterior e do fórnice;
- fórnice (direito e esquerdo) e septo pelúcido;
- hipotálamo e estria medular do tálamo (direita e esquerda);
- 17 tratos, fascículos e processos da medula espinal;
- 3 núcleos da medula espinal;
- substância branca da medula espinal.

A forma é a mesma do Z-Anatomy. As cores estão no item 4.

## 10. Formato de exportação

- glTF 2.0 binário (`.glb`), um arquivo por sistema, mais o `skin.glb`.
- Cada estrutura é um nó com nome igual ao `anat_id`.
- Compressão Draco (nível 6; posições com 14 bits e normais com 10 bits). É uma compactação
  com perda muito pequena.
- Os modificadores do Blender (espelho, repetição, curva e outros) foram aplicados na
  exportação. A forma final é a que o Z-Anatomy mostra.
- Unidade: metro. Eixo Y para cima (padrão glTF). Todos os arquivos têm a mesma origem.

## 11. Orelha média e orelha interna do OpenEar (v3.1, 14/12/2026)

**Obra usada:** OpenEar – Daniel Manuel Sieber, Steven Arild Wuyts Andersen, Mads Sølvsten
Sørensen, Peter Trier Mikkelsen. Licença CC BY 4.0. doi:10.5281/zenodo.4362584. Os arquivos
originais e a data em que foram obtidos estão guardados com o projeto.

Entraram 12 peças, 6 de cada lado:
- martelo, bigorna, estribo e membrana timpânica, com os mesmos identificadores das peças
  antigas (`malleus`, `incus`, `stapes`, `tympanic_membrane`);
- rampa do tímpano (`scala_tympani`, identificador novo);
- labirinto: rampa do vestíbulo, vestíbulo e canais semicirculares
  (`labyrinth_scala_vestibuli_vestibule_canals`, identificador novo). No OpenEar é uma peça só,
  chamada ScalaVestibuli, e ela foi mantida inteira.

O que foi alterado nas peças do OpenEar:
- **Tamanho e lugar.** As peças foram ampliadas em 10% (escala 1,1014, a mesma para todas) e
  posicionadas para casar com o osso temporal do modelo. O encaixe usou o lugar do martelo, da
  bigorna, do estribo e da membrana timpânica antigos do Z-Anatomy. Erro médio: 0,24 mm.
- **Lado esquerdo.** O OpenEar é uma orelha direita. A orelha esquerda é o espelho da direita
  em relação ao meio do corpo.
- **Simplificação.** Cada peça ficou com 1.000 a 2.500 pontos. A forma mudou no máximo 0,03 mm.
- **Cores.** As cores por ponto que vêm no OpenEar não são usadas. As cores são as do item 4.
- **Nomes e identificadores** em português e inglês, como no item 8.

Não foram usados: dura-máter, artéria carótida, nervo facial e corda do tímpano do OpenEar.
O nervo coclear do OpenEar também ficou fora. A forma dele é um bloco truncado na borda do
volume escaneado. Ele fica até 8,3 mm fora do osso temporal e a 5,2 mm do nervo
vestibulococlear do modelo.

**Limitação conhecida:** as duas voltas de baixo da cóclea (rampa do tímpano e labirinto)
saem de 1,3 a 1,9 mm pela face de baixo do osso temporal do modelo. O osso temporal do
Z-Anatomy é fino nesse ponto; a cóclea antiga do Z-Anatomy também saía ali. As peças não
foram movidas, cortadas nem mudadas de tamanho.

## Histórico das versões

- **v1, 11/12/2026:** primeira entrega, com 2936 estruturas, ainda com os materiais
  originais do Z-Anatomy.
- **v2, 12/12/2026:** cores naturais, pupilas, pele numa peça só e revisão dos sistemas;
  substância branca fora. Total: 2907 estruturas.
- **v3, 14/12/2026:** saem 12 peças por licença e voltam 30 de substância branca.
  Total: 2925 estruturas.
- **v3.1, 14/12/2026:** orelha média e orelha interna novas, do OpenEar (CC BY 4.0):
  12 peças. Total: 2937 estruturas.
