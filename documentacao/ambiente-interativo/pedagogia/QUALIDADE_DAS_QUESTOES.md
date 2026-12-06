# Qualidade das questões

## Clareza e resposta

Use linguagem infantil, simples e objetiva, com uma tarefa principal por tela quando possível. A
questão deve ser autossuficiente quando a criança não puder consultar o caderno. Leitura de apoio
ensina o necessário sem entregar o gabarito.

Evite resposta aberta quando várias formulações legítimas não puderem ser validadas com segurança.
Prefira alternativa, banco fechado, transformação definida ou conjunto explícito de respostas;
quando o objetivo for escrita, considere ditado com resposta determinada.
Exija maiúscula, acento, pontuação ou frase completa somente quando isso for objetivo pedagógico e
estiver claro no enunciado.

Imagens têm função pedagógica, descrição significativa e autoria/licença adequada. Ornamentação não
deve competir com a tarefa nem substituir texto necessário.

Para revisões futuras, cada questão avaliativa deve exigir uma decisão cognitiva: reconhecer,
discriminar, comparar, aplicar, corrigir ou interpretar. Evite pedir a mesma sequência explícita
(como “digite LH”) em todos os campos, mostrar a palavra completa ao lado da lacuna ou permitir
resolver o item apenas copiando letras visíveis. O apoio “Leia para aprender” deve ensinar a regra
geral sem entregar a resposta específica do item.

## Transições entre subquestões

Cada mudança significativa de objetivo pedagógico dentro de uma questão deve ter um enunciado
próprio, imediatamente antes dos exercícios correspondentes. Use um título, uma explicação, um
exemplo ou uma dica quando necessário. Agrupe perguntas que consultam a mesma frase, texto ou
imagem e mantenha esse apoio disponível durante a resolução. Os exemplos devem ser diferentes
das respostas avaliadas.

Aplique esta regra a todas as matérias. Escreva instruções que a criança consiga seguir sem
intervenção constante de um adulto. Use imagens que ajudem a resolver a tarefa e confira sua
legibilidade no tamanho em que aparecerão. Desktop Amplo deve aproximar os apoios dos itens
correspondentes e organizar a leitura, com rolagem vertical quando necessária. Use a validação
humana para detectar confusões e transições que os testes automatizados não medem.

## Alternativas e gabarito

As posições corretas têm distribuição determinística, irregular e reproduzível. Elas não mudam a
cada reload e não dependem de aleatoriedade em runtime. Ao preparar o conteúdo, evite:

- quatro ou mais corretas consecutivas na mesma posição;
- alternância perfeita prolongada como A/B/A/B/A/B;
- concentração extrema numa posição;
- sequência que replica a ordem apresentada no título, banco ou texto de apoio;
- distratores absurdos que revelam a correta sem exigir o conhecimento avaliado.

A auditoria mecânica detecta padrões de posição, não qualidade semântica. Testes podem reutilizar
`tests/helpers/auditoria-gabaritos.js`; o gabarito do percurso completo continua independente do
conteúdo renderizado.

## Uso real

Automação não mede ambiguidade percebida, dificuldade, ergonomia nem estratégia de chute. Durante o
uso real, observe hesitação, leitura das pistas, padrões descobertos pela criança, áudio e correção.
Registre validação somente após confirmação do usuário e corrija o menor escopo necessário sem
reescrever atividades que continuam adequadas.
