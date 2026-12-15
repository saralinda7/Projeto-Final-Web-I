# Relatório de Validação e Testes — Atualização CSS

**Aplicação:** CineFriends\
**Arquivo testado:** `style.css` (mantendo o `script.js` original)\
**Última atualização:** 15/12/2026

## 1. Registro dos testes da equipe

| ID | RF / RT | Data | Procedimento | Esperado | Obtido | Situação | Responsável |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T01 | RF01 / RT02 | 15/12/2026 | Abrir a página com o novo CSS e verificar o mapa, o corredor central e a legenda no cabeçalho. | Fileiras centralizadas com corredor de `60px`, legenda alinhada e visual fiel ao wireframe. | O mapa e o painel de resumo (com borda arredondada) ficaram bem alinhados ao wireframe. | Aprovado | Suellen Maria |
| T02 | RF02 | 15/12/2026 | Passar o mouse e clicar no assento disponível `D3`, depois clicar novamente. | Hover verde claro (`--verde-hover-assento`), mudar para preto ao selecionar e voltar ao branco ao desmarcar. | As cores, o cursor `pointer` e a transição funcionaram perfeitamente com o `script.js`. | Aprovado | Suellen Maria |
| T03 | RF03 | 15/12/2026 | Passar o mouse e clicar no assento ocupado `A3`. | Exibir fundo cinza com o "X" desenhado, cursor `not-allowed` e bloquear a seleção. | O "X" em gradiente apareceu certinho, o cursor bloqueou e o JS exibiu a mensagem de ocupado. | Aprovado | Suellen Maria |
| T04 | RF04 / RF05 | 15/12/2026 | Selecionar vários assentos seguidos (`A1, A2, A4, A5, A7, A8`) e observar o painel `.resumo`. | Quebrar linha sem estourar a caixa (`overflow-wrap: anywhere`) e mostrar quantidade e valor certos. | A lista quebrou linha dentro do painel sem deformar o card e os valores atualizaram normal. | Aprovado | Suellen Maria |
| T05 | RF06 / RF07 | 15/12/2026 | Confirmar reserva de `D3, D4` e depois testar hover/clique em "Limpar seleção". | Assentos confirmados ganharem o visual com "X" de ocupado e botões responderem ao hover/active. | Ao confirmar, o JS mudou `data-estado="ocupado"` e o CSS aplicou o "X" automaticamente. | Aprovado | Suellen Maria |
| T06 | Limite (Mobile) | 15/12/2026 | Reduzir a largura da janela para menos de `600px` e testar seleção e confirmação. | Assentos reduzirem para `34px`, corredor para `18px` e resumo ir para baixo do mapa sem sobreposição. | A responsividade funcionou bem e todos os botões continuaram clicáveis no celular. | Aprovado | Suellen Maria |
| T07 | Limite (Foco) | 15/12/2026 | Navegar com `Tab` pelos assentos e botões do resumo no novo CSS. | Exibir contorno verde escuro (`:focus-visible`) bem visível ao redor do elemento focado. | O destaque de foco apareceu claramente em cada assento e botão. | Aprovado | Isaac Franco |

## 2. Problemas e correções

| Teste | Problema | Causa | Correção | Commit |
| --- | --- | --- | --- | --- |
| Visual / Layout | Nenhum bug funcional encontrado após a troca do CSS. | Como o CSS usa os mesmos seletores de classe e atributos `[data-estado]`, todas as mudanças feitas pelo `script.js` refletiram na hora. | Nenhuma correção necessária no JS ou CSS. |  |

## 3. Reexecução dos testes

| Teste | Data | Resultado após correção | Situação |
| --- | --- | --- | --- |
| T01 a T07 | 15/12/2026 | Todas as regras visuais (cores, X nos ocupados, hover e mobile) funcionaram junto com o `script.js`. | Aprovado |

## 4. Conclusão da equipe

* **Principais dificuldades:** Ajustar o desenho do "X" nos assentos ocupados usando `linear-gradient` no CSS puro e calibrar os tamanhos na media query de `600px` para não apertar os blocos.
* **Problemas corrigidos:** Nenhum erro ocorreu na integração com o JavaScript; os novos estilos apenas melhoraram o feedback visual das ações que o `script.js` já fazia.
* **Limitações:** Por ser uma aplicação estática em HTML/CSS/JS, os assentos reservados voltam ao estado inicial se a página for recarregada.
* **O que aprendemos:** Aprendemos a usar variáveis CSS (`:root`), responsividade com `@media` e a manter a separação entre visual (CSS) e comportamento (JS) através do atributo `data-estado`.
