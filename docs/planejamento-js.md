# Planejamento JavaScript

**Aplicação:** CineFriends
**Última atualização:** 08/12/2026

## 1. Estados e dados

- Cada assento é um botão dentro de `.mapa`, com `id` no formato `assento-A1`.
- O estado fica no atributo `data-estado`: `disponivel`, `selecionado` ou `ocupado`.
- Preço unitário do ingresso: R$ 20,00.
- O RF01 (mapa de lugares) é estático, feito no HTML, e por isso não está na tabela.

## 2. Tabela de planejamento

| RF | Ação do usuário | Elementos HTML | Lógica pretendida | Recursos JS previstos | Responsável |
|----|-----------------|----------------|-------------------|-----------------------|-------------|
| RF02 | Clicar em um assento disponível ou selecionado | `.mapa .assento` | Ler o estado do assento clicado. Se for `disponivel`, mudar para `selecionado`; se for `selecionado`, voltar para `disponivel`. Atualizar o resumo | `querySelectorAll`, `for`, `onclick`, `dataset.estado`, `if` | Isaac Franco |
| RF03 | Clicar em um assento ocupado | `.mapa .assento` | Antes de qualquer alteração, verificar se o estado é `ocupado`. Se for, avisar na área de mensagens e encerrar a função | `dataset.estado`, `if`, `return`, `textContent` | Isaac Franco |
| RF04 | Selecionar ou desmarcar um assento | `#lista-assentos`, `#quantidade` | Buscar os assentos selecionados no mapa, reunir seus códigos e contar. Sem seleção, mostrar "Nenhum" e 0 | `querySelectorAll`, `for`, `push`, `join`, `length`, `textContent` | Suellen Maria |
| RF05 | Selecionar ou desmarcar um assento | `#valor-total` | Multiplicar a quantidade de selecionados por 20 e exibir no formato `R$ 40,00` | Constante, multiplicação, `toFixed`, `replace`, `textContent` | Suellen Maria |
| RF06 | Clicar em "Confirmar reserva" | `#btn-confirmar`, `#mensagem` | Se não houver seleção, mostrar um aviso. Se houver, guardar os códigos, mudar os selecionados para `ocupado`, zerar o resumo e mostrar "Reserva confirmada! Assentos: D3, D4" | `onclick`, `if`, `for`, `dataset.estado`, `join`, `textContent` | Suellen Maria |
| RF07 | Clicar em "Limpar seleção" | `#btn-limpar`, `#mensagem` | Mudar apenas os selecionados para `disponivel`, manter os ocupados, zerar o resumo e restaurar a mensagem inicial | `onclick`, `querySelectorAll`, `for`, `dataset.estado`, `textContent` | Suellen Maria |

## 3. Revisões

| Data | Requisito | Mudança | Motivo |
|------|-----------|---------|--------|
| - | - | Nenhuma revisão até o momento | - |
