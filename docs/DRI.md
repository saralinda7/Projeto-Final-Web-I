# Documento de Requisitos Iniciais (DRI)

## 1. Identificação

- **Nome da aplicação:** CineFriends
- **Contexto escolhido:** Sistema de seleção e reserva de assentos para sala de cinema
- **Data de criação:** 02/12/2026
- **Data da última atualização:** 15/12/2026

| Nome do integrante | Usuário do GitHub | Responsabilidade principal |
| :--- | :--- | :--- |
| Sara Raquel | [@saralinda7](https://github.com/saralinda7) | Planejamento, documentação (README e DRI) e integração |
| Bianca Castro | [@biancastro09](https://github.com/biancastro09) | Wireframe e estilização CSS |
| Isaac Franco | [@IsaacFranco-012](https://github.com/IsaacFranco-012) | Estrutura semântica HTML e planejamento js |
| Suellen Maria | [@tosuzx](https://github.com/tosuzx) | JavaScript e relatório de testes |

---

## 2. Descrição da aplicação

O **CineFriends** é uma aplicação web interativa que simula o processo de escolha e reserva de assentos em uma sala de cinema. O sistema é voltado para espectadores que desejam visualizar a disposição dos lugares da sala, verificar quais poltronas estão livres ou já reservadas e selecionar seus assentos antes de confirmar a reserva.

Na aplicação, o usuário poderá visualizar o mapa da sala com a indicação da tela, clicar nos assentos disponíveis para selecioná-los ou desmarcá-los, acompanhar em tempo real a lista de poltronas escolhidas, a quantidade de ingressos e o valor total da reserva, além de confirmar ou limpar sua seleção diretamente no navegador. Trata-se de uma simulação executada no navegador, sem pagamento, autenticação ou armazenamento permanente.

---

## 3. Requisitos funcionais

| ID | Descrição |
| :--- | :--- |
| **RF01** | Apresentar um mapa de lugares identificados individualmente por fileira e número. |
| **RF02** | Permitir selecionar e desmarcar lugares disponíveis por meio de cliques. |
| **RF03** | Impedir a seleção de lugares previamente ocupados, mantendo seu estado inalterado. |
| **RF04** | Exibir em tempo real a quantidade e a identificação dos assentos selecionados pelo usuário *(JavaScript)*. |
| **RF05** | Calcular e atualizar automaticamente o valor total dos ingressos conforme os assentos são selecionados ou desmarcados *(JavaScript)*. |
| **RF06** | Permitir confirmar a reserva por meio de um botão, alterando o estado dos assentos selecionados para ocupados e exibindo uma mensagem de confirmação. Se não houver nenhum assento selecionado, exibir um aviso e não confirmar a reserva *(JavaScript)*. |
| **RF07** | Permitir limpar toda a seleção atual por meio de um botão de limpar, retornando os assentos selecionados ao estado disponível *(JavaScript)*. |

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
| **Como serão organizados?** | Em fileiras horizontais alinhadas com Flexbox. Cada fileira tem dois blocos de 4 assentos (1 a 4 e 5 a 8), separados por um corredor central. A **Tela** fica representada na parte superior do mapa. |
| **Quais assentos começam ocupados?** | 10 assentos fixos: A3, A6, B2, B5, B8, C4, C5, D1, D7 e E4. Os demais começam disponíveis. |
| **Como o usuário identificará os estados dos lugares?** | Por meio de uma legenda visível no cabeçalho: **Disponível** (fundo branco com borda), **Selecionado** (fundo preto com texto branco) e **Ocupado** (fundo cinza claro com um X sobre o assento). O estado ocupado não depende apenas da cor. |
| **Quais informações serão apresentadas na página?** | Nome da aplicação, legenda de estados, indicação da tela, mapa de assentos e um painel lateral "Resumo da Reserva" com a lista dos assentos selecionados, a quantidade de ingressos e o valor total, além dos botões **Confirmar reserva** e **Limpar seleção**. Abaixo do mapa e do resumo, uma caixa de mensagens. |
| **Qual será o valor dos ingressos?** | R$ 20,00 por assento, valor fixo definido no código e usado no cálculo do valor total (RF05). O valor unitário não aparece como linha separada no painel. |
| **Como serão exibidas as mensagens ao usuário?** | Em uma caixa de mensagens abaixo do mapa e do painel de resumo, usada para a confirmação da reserva (RF06) e para o aviso de que não há assentos selecionados. |
| **Como o layout será dividido (HTML semântico)?** | `header` (nome e legenda), `main` com uma `section` (tela e mapa), um `aside` (resumo da reserva) e a caixa de mensagens abaixo deles, e `footer`. |

---

## 6. Histórico de alterações

| Data | Alteração realizada | Motivo |
| :--- | :--- | :--- |
| 08/12/2026 | Atualização do DRI. | Documentação coerente com wireframe. |
| 08/12/2026 | Atualização do README. | Atualização da documentação e das responsabilidades. |
| 10/12/2026 | JavaScript: implementação do arquivo `script.js` com seleção e desmarcação de assentos (RF02), bloqueio de assentos ocupados (RF03), atualização automática do resumo e valor total (RF04 e RF05), confirmação de reserva (RF06) e limpeza de seleção (RF07). | Adicionar toda a lógica de funcionamento e interatividade da aplicação conforme o planejamento JS e o prazo da etapa. |
| 14/12/2026 | CSS: o estado Ocupado passou a mostrar um X sobre o assento. Também foram adicionados efeito de hover nos assentos disponíveis, corredor central com largura fixa, resumo com cantos arredondados e ajustes para celular. | Seguir a decisão do DRI de que o estado ocupado não depende só da cor, e o wireframe. |
| 14/12/2026 | CSS final: cores e tamanhos em variáveis, responsividade para tablet e celular, foco visível no teclado e ajuste da legibilidade do código nos assentos ocupados. | Organização do código e melhor usabilidade. |
| 15/12/2026 | HTML: botões com `type="button"` e caixa de mensagens com `role="status"` e `aria-live`. | Boas práticas e acessibilidade, para que os avisos sejam lidos por leitores de tela. |
| 15/12/2026 | HTML final: `aria-label` nos assentos e fileiras, `meta description`, `noscript` e comentários ligando cada bloco aos RFs e RTs. | Acessibilidade e facilidade de manutenção e de explicação do código. |
| 15/12/2026 | Relatório de testes (versão CSS): validação dos novos estilos do `style.css` (X nos assentos ocupados, hover, corredor fixo, responsividade e foco no teclado) em conjunto com o JavaScript. | Garantir que as melhorias visuais e de layout mantêm todos os requisitos funcionais operando corretamente. |
| 15/12/2026 | Relatório de testes (versão HTML): validação das melhorias de acessibilidade e semântica do `index.html` (`type="button"`, `aria-label`, `role="status"` e `aria-live`) em conjunto com o JavaScript. | Verificar a compatibilidade da estrutura HTML atualizada e das mensagens dinâmicas com leitores de tela e com o `script.js`. |
