# Modelos 3D do Anatomify — pacote aberto

**Versão 3.1, de 14 de dezembro de 2026.**

## O que é

Este pacote traz os modelos 3D do corpo humano usados no aplicativo Anatomify. São 2937
estruturas anatômicas (ossos, músculos, articulações, vasos, nervos, órgãos e outras),
separadas por sistema do corpo.

Os modelos são uma adaptação do Z-Anatomy e de outras obras abertas (ver `CREDITOS.md`).
Eles são distribuídos sob a licença Creative Commons Atribuição-CompartilhaIgual 4.0
Internacional (CC BY-SA 4.0). Você pode usar, copiar, modificar e distribuir, inclusive para
fins comerciais. Para isso, precisa dar o crédito às obras originais e distribuir as suas
modificações sob a mesma licença.

## Arquivos

- `glb/<sistema>.glb`: um arquivo por sistema, em formato glTF 2.0 binário, sem senha e sem
  criptografia. São 14 arquivos: cardiovascular, digestive, endocrine, integumentary,
  joints, lymphatic, muscular, nervous, reproductive, respiratory, sensory, skeletal,
  urinary e skin (a pele do corpo inteiro numa peça só).
- `CREDITOS.md`: autores, obras originais e licenças.
- `MUDANCAS.md`: tudo o que foi alterado em relação ao Z-Anatomy, com datas.
- `LICENSE.txt`: nome da licença e endereço do texto legal.

## Detalhes técnicos

- Cada estrutura é um nó do arquivo `.glb`. O nome do nó é um identificador em inglês, com o
  lado no fim (`_l` esquerdo, `_r` direito), por exemplo `femur_l`. O mesmo valor está em
  `extras.anat_id`.
- A geometria é compactada com Draco (extensão `KHR_draco_mesh_compression`). No three.js,
  use o `DRACOLoader`. O Blender importa direto.
- A unidade é o metro, e o eixo Y aponta para cima. Todos os arquivos têm a mesma origem:
  carregados juntos, encaixam sem ajuste.
- Cada material tem só a cor, a rugosidade e a opacidade. Não há texturas.

## Limitações conhecidas

- Orelha interna (do OpenEar): as duas voltas de baixo da cóclea (`scala_tympani_l/_r` e
  `labyrinth_scala_vestibuli_vestibule_canals_l/_r`) saem de 1,3 a 1,9 mm pela face de baixo
  do osso temporal (`temporal_bone_l/_r`). O osso temporal do modelo é fino nesse ponto; a
  cóclea antiga do Z-Anatomy também saía ali. As peças não foram movidas nem cortadas.

Os autores das obras originais não endossam este pacote. Os modelos são fornecidos como
estão, sem garantias.
