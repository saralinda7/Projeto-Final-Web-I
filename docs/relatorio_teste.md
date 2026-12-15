# Relatório de Validação e Testes — Atualização HTML

**Aplicação:** CineFriends\
**Arquivo validado:** `index_.html` (mantendo `script.js`)\
**Última atualização:** 15/12/2026

## 1. O que mudou no HTML

Na nova versão do HTML (`index.html`), adicionamos `type="button"` em todos os botões de assentos e nos botões do resumo (`#btn-confirmar` e `#btn-limpar`), incluímos atributos de acessibilidade (`aria-label`, `role="group"`, `aria-hidden="true"`, `role="status"` e `aria-live="polite"`), além da tag `<noscript>` e meta descrição.

## 2. Registro dos testes da equipe

| ID | RF / RT | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T01 | RF01 / RT01 | 15/12/2026 | Abrir a página e conferir a estrutura semântica e os 40 assentos (`A1` a `E8`). | Todos os botões carregarem com `type="button"` e `aria-label` correspondente sem quebrar o layout. | Os 40 assentos carregaram normalmente e com identificação individual. | Aprovado | Isaac Franco |
| T02 | RF02 | 15/12/2026 | Clicar no assento `D3` e depois clicar novamente para desmarcar. | Alternar o `data-estado` entre `disponivel` e `selecionado` sem recarregar a página. | Alternou certinho nos dois cliques e o `script.js` leu o estado sem problemas. | Aprovado | Isaac Franco |
| T03 | RF03 | 15/12/2026 | Clicar no assento ocupado `A3`. | Manter ocupado e atualizar `#mensagem` com `role="status"` e `aria-live="polite"`. | Continuou ocupado e exibiu o aviso na área de mensagens normalmente. | Aprovado | Isaac Franco |
| T04 | RF04 / RF05 | 15/12/2026 | Selecionar `D3` e `D4` e conferir `#lista-assentos`, `#quantidade` e `#valor-total`. | Exibir `D3, D4`, `2` e `R$ 40,00`. | Atualizou todos os campos do resumo corretamente. | Aprovado | Suellen Maria |
| T05 | RF06 | 15/12/2026 | Com `D3` e `D4` selecionados, clicar em `#btn-confirmar` (`type="button"`). | Mudar os assentos para `ocupado`, zerar o resumo e confirmar na área de mensagens. | Confirmou a reserva e exibiu `"Reserva confirmada! Assentos: D3, D4"`. | Aprovado | Suellen Maria |
| T06 | RF07 | 15/12/2026 | Selecionar `B1` e `B3` e clicar em `#btn-limpar` (`type="button"`). | Limpar apenas os selecionados e restaurar a mensagem inicial. | Limpou a seleção e zerou o resumo sem mexer nos assentos ocupados. | Aprovado | Suellen Maria |
| T07 | Acessibilidade | 15/12/2026 | Navegar pelos assentos usando a tecla `Tab` e apertar `Enter` ou `Espaço`. | Conseguir focar e selecionar/desmarcar assentos pelo teclado. | Os botões responderam ao teclado e o leitor de tela identificou cada fileira e assento. | Aprovado | Isaac Franco |
| T08 | Caso limite | 15/12/2026 | Clicar em "Confirmar reserva" sem nenhum assento selecionado. | Mostrar aviso e não confirmar reserva vazia. | Exibiu o aviso na caixa de mensagens sem erro no console. | Aprovado | Suellen Maria |

## 3. Problemas e correções

| Teste | Problema | Causa | Correção | Commit |
| --- | --- | --- | --- | --- |
| \- | Nenhum erro encontrado após a atualização do HTML. | Os `id`, classes e `data-estado` usados pelo `script.js` foram mantidos intactos. | \- |
## 4. Conclusão da equipe

* **Principais dificuldades:** Garantir que a inclusão dos atributos ARIA e do `<noscript>` não alterasse a hierarquia usada pelos seletores do `script.js` (como `.mapa .assento`).
* **Problemas corrigidos:** Nenhum defeito funcional surgiu; a atualização melhorou a semântica e a acessibilidade sem precisar alterar uma linha do JavaScript.
* **Limitações:** Por ser uma aplicação front-end estática, recarregar a página volta os assentos ao estado inicial definido no HTML.
* **O que aprendemos:** Vimos na prática como melhorar a acessibilidade e a estrutura semântica do HTML mantendo a compatibilidade total com o CSS e o JavaScript já prontos.
