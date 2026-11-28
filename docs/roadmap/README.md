# Roadmap de Nebular

Demonstra o uso de Nebular React em páginas reais de exemplo, com temas, navegação, formulários, tabelas e layouts.

## Ponto de partida

É um app Vite independente, com páginas e temas em src e scripts de desenvolvimento, build e teste no próprio package.json.

## Entregas propostas

- [ ] **Base funcional.** Revisar a navegação e os exemplos que cobrem formulários, listas, tabelas e layout sob os temas disponíveis.
- [ ] **Validação dos fluxos.** Adicionar cenários representativos de estados vazio, erro e carregamento e cobrir teclado e responsividade.
- [ ] **Integração e evolução.** Validar compatibilidade com a API de NebularCore e divulgar o caminho para reproduzir cada cenário de teste.

O [README](../../README.md#integrações) detalha os fluxos entre módulos. As [orientações de desenvolvimento](../../AGENTS.md) indicam onde começar no código.

## Histórico e pendências registradas

Esta seção preserva registros anteriores de implementação e revisão. Reconfira as pendências e os resultados históricos no checkout antes de usá-los como critério de aceite.

### Média Prioridade

- **React e Vite.** O `package.json` já declara React 19 e Vite 8. Validar o build e os cenários da demo ao atualizar as dependências.
- **Sincronizar versões com NebularCore**: Se `@nebular-react/*` packages mudam API, demo pode quebrar.

### Baixa Prioridade

- **Adicionar mais exemplos**: Cobrir todos os componentes do NebularCore.
- **Instruções da demo.** Manter o README alinhado aos scripts, aos exemplos e ao uso da biblioteca local.
