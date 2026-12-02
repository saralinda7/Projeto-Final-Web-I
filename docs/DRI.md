# Documento de Requisitos Iniciais (DRI)

## 1. Identificação

* *Nome da aplicação:* CineFriends
* *Contexto escolhido:* Sistema de seleção e reserva de assentos para sala de cinema
* *Data de criação:* 04/12/2026
* *Data da última atualização:* 04/12/2026

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
| :--- | :--- | :--- |
| [Sara Raquel] | [@saralinda7](https://github.com/saralinda7) | Planejamento, documentação (README e DRI) e integração |
| [Bianca Castro] | [@biancastro09](https://github.com/biancastro09) | Wireframe e estilização CSS (mapa com Flexbox) |
| [Isaac Franco] | [@IsaacFranco-012](https://github.com/IsaacFranco-012) | Estrutura semântica HTML e lógica JS (seleção e estados dos assentos) |
| [Suellen Maria] | [@tosuzx](https://github.com/tosuzx) | Lógica JS (funcionalidades adicionais) e relatório de validação e testes |

---

## 2. Descrição da aplicação

O *CineFriends* é uma aplicação web interativa que simula o processo de escolha e reserva de assentos em uma sala de cinema. O sistema é voltado para espectadores que desejam visualizar a disposição dos lugares da sala, verificar quais poltronas estão livres ou já reservadas e selecionar seus assentos antes de confirmar a compra dos ingressos.

Na aplicação, o usuário poderá visualizar o mapa da sala com a indicação da tela, clicar nos assentos disponíveis para selecioná-los ou desmarcá-los, acompanhar em tempo real a lista de poltronas escolhidas, a quantidade de ingressos e o valor total da reserva, além de confirmar ou limpar sua seleção diretamente no navegador.

---

## 3. Requisitos funcionais

| ID | Descrição |
| :--- | :--- |
| *RF01* | Apresentar um mapa de lugares identificados individualmente por fileira e número. |
| *RF02* | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. |
| *RF03* | Impedir a seleção de lugares previamente ocupados, mantendo seu estado inalterado. |
| *RF04* | Exibir em tempo real a quantidade e a identificação dos assentos selecionados pelo usuário *(JavaScript)*. |
| **RF05** | Calcular e atualizar automaticamente o valor total dos ingressos conforme os assentos são selecionados ou desmarcados *(JavaScript)*. |
| **RF06** | Permitir confirmar a reserva por meio de um botão, alterando o estado dos assentos selecionados para ocupados e exibindo uma mensagem de confirmação *(JavaScript)*. |
| **RF07** | Permitir limpar toda a seleção atual por meio de um botão de cancelar/limpar, retornando os assentos selecionados ao estado disponível *(JavaScript)*. |

---

## 4. Requisitos técnicos

| ID | Tecnologia | Requisito |
| :--- | :--- | :--- |
| **RT01** | HTML | Utilizar tags semânticas (`header`, `main`, `section`, `aside`, `footer`) para estruturar e organizar a página. |
| **RT02** | CSS | Utilizar Flexbox na construção e organização do mapa de lugares e fileiras. |
| **RT03** | JavaScript | Implementar toda a lógica de funcionamento, manipulação do DOM e interatividade utilizando apenas JavaScript puro, sem bibliotecas ou frameworks externos. |

---

## 5. Decisões iniciais da equipe

| Questão | Decisão |
| :--- | :--- |
| **Quantos lugares haverá no mapa?** | 40 lugares no total, divididos em 5 fileiras com 8 assentos cada. |
| **Como serão identificados?** | Por código alfanumérico combinando a letra da fileira (A a E) e o número da poltrona (1 a 8), como `A1`, `A2`... até `E8`. |
| **Como serão organizados?** | Em fileiras horizontais alinhadas com Flexbox, com uma representação visual da **Tela do Cinema** na parte superior do mapa. |
| **Como o usuário identificará os estados dos lugares?** | Por meio de cores distintas e uma legenda explicativa visível na tela: **Disponível** (verde/cinza claro), **Selecionado** (azul/amarelo) e **Ocupado** (vermelho/cinza escuro com cursor bloqueado). |
| **Quais informações serão apresentadas na página?** | Nome do filme/sessão fictícia, posição da tela, mapa de assentos, legenda de estados, lista dos assentos selecionados, quantidade de ingressos, valor unitário (ex.: R$ 20,00) e valor total, além dos botões de **Confirmar Reserva** e **Limpar Seleção**. |

---

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
| :--- | :--- | :--- |
| 04/12/2026 | Criação da versão inicial do DRI. | Definição da proposta, requisitos iniciais e regras do sistema CineFriends.
