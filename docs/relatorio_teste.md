# Relatório de Validação e Testes

**Aplicação:** CineFriends  
**Última atualização:** 14/12/2026

## 1. Registro dos testes da equipe

| ID | RF | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
|----|----|------|--------------|----------|--------|----------|-------------|
| T01 | RF01 | 12/12/2026 | Abrir a página e conferir se todos os assentos de `A1` a `E8` aparecem com códigos únicos. | Todos os 40 lugares identificados individualmente. | Os 40 assentos apareceram certinhos, sem repetir código. | Aprovado | Isaac Franco |
| T02 | RF02 | 12/12/2026 | Clicar no assento disponível `D3`. | O assento muda para selecionado (fica preto). | Mudou para selecionado normalmente. | Aprovado | Isaac Franco |
| T03 | RF02 | 12/12/2026 | Clicar de novo no assento `D3` que já estava selecionado. | O assento volta a ficar disponível (branco). | Voltou para disponível. | Aprovado | Isaac Franco |
| T04 | RF03 | 12/12/2026 | Tentar clicar no assento ocupado `A3`. | Não deixa selecionar e mostra aviso na área de mensagens. | Continuou ocupado e apareceu a mensagem avisando que o assento está ocupado. | Aprovado | Isaac Franco |
| T05 | RF04 | 12/12/2026 | Selecionar `D3` e `D4`, olhar o resumo e depois desmarcar os dois. | Mostrar `D3, D4` e quantidade `2`; ao desmarcar, voltar para `Nenhum` e `0`. | Atualizou a lista e a quantidade certinho nas duas situações. | Aprovado | Suellen Maria |
| T06 | RF05 | 12/12/2026 | Selecionar dois assentos (`D3` e `D4`) e conferir o valor total. | Mostrar `R$ 40,00` (2 ingressos de R$ 20,00). | Exibiu `R$ 40,00` formatado com vírgula. | Aprovado | Suellen Maria |
| T07 | RF06 | 12/12/2026 | Com `D3` e `D4` selecionados, clicar em "Confirmar reserva". | Os assentos viram ocupados, o resumo zera e aparece a mensagem de confirmação. | Funcionou como esperado e exibiu `"Reserva confirmada! Assentos: D3, D4"`. | Aprovado | Suellen Maria |
| T08 | RF07 | 12/12/2026 | Selecionar `A1` e `A2` e clicar em "Limpar seleção". | Só `A1` e `A2` voltam a ficar disponíveis; os ocupados não mudam e o resumo zera. | Limpou apenas os selecionados, manteve os ocupados e zerou o resumo. | Aprovado | Suellen Maria |
| T09 | RF06 | 13/12/2026 | Clicar em "Confirmar reserva" sem escolher nenhum assento (caso limite). | Não confirmar e pedir para selecionar pelo menos um assento. | Mostrou o aviso na tela e não confirmou nada vazio. | Aprovado | Suellen Maria |
| T10 | RF02 / RF03 | 13/12/2026 | Clicar várias vezes seguidas no mesmo assento (`B1`) e depois clicar em um ocupado (`D1`) (caso limite). | Alternar o estado sem travar e manter o ocupado bloqueado. | Funcionou normal sem dar erro no console. | Aprovado | Isaac Franco |

## 2. Problemas e correções

| Teste | Problema | Causa | Correção | Commit |
|-------|----------|-------|----------|--------|
| Integração JS | O HTML e o CSS abriam normal, mas clicar nos assentos não fazia nada. | O arquivo `script.js` não estava na mesma pasta/nome certo que o `index.html` chamava. | Colocamos o `script.js` na pasta raiz junto com o `index.html` e `style.css`. | `[colocar hash do commit]` |

## 3. Reexecução dos testes

| Teste | Data | Resultado após correção | Situação |
|-------|------|-------------------------|----------|
| T01 a T10 | 14/12/2026 | Todos os cliques, cálculos e mensagens funcionaram corretamente no navegador. | Aprovado |

## 4. Conclusão da equipe

* **Principais dificuldades:** Fazer os três arquivos (`index.html`, `style.css` e `script.js`) conversarem direito e lembrar de usar `.mapa .assento` no JS para não pegar os quadradinhos da legenda sem querer.
* **Problemas corrigidos:** Arrumamos a ligação do `script.js` com o `index.html` para o clique nos botões funcionar.
* **Limitações:** Como é uma simulação só no navegador, se atualizar a página (`F5`) as reservas feitas voltam ao estado inicial do HTML.
* **O que aprendemos:** Aprendemos a ligar o planejamento com o código na prática, usar `data-estado` para mudar o visual pelo CSS e testar cada detalhe antes de entregar.