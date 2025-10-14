# Ktírio AI - Instruções para Claude Code

## Contexto do Projeto
Ktírio AI é um editor de imagens com IA e staging virtual para arquitetura/design.

## Princípios de Desenvolvimento
1. **Qualidade > Velocidade:** Código limpo e testável
2. **Modular:** Features independentes
3. **Documentação Mínima:** Apenas o essencial
4. **Zero Código Morto:** Se não é usado, não existe

## Estrutura do Projeto
[Ver ARCHITECTURE.md]

## Regras de Codificação

### Nomenclatura
- **Componentes:** PascalCase (ImageEditor.tsx)
- **Utils:** camelCase (imageProcessor.ts)
- **Constants:** UPPER_SNAKE_CASE (API_ENDPOINTS.ts)

### Organização de Arquivos
```
src/features/image-editor/
├── components/      # UI components
├── hooks/          # Custom hooks
├── utils/          # Feature-specific utils
├── types.ts        # TypeScript types
└── index.ts        # Public API
```

### Comentários
- ❌ NÃO: Comentar o óbvio
- ✅ SIM: Comentar o "porquê", não o "o quê"
- ✅ SIM: Documentar funções complexas

### Testes
- Toda feature nova = testes
- Cobertura mínima: 80%
- Usar Jest + React Testing Library

## Integrações de IA

### Gemini (Nano Banana)
- **Modelo alvo:** Gemini 2.5 Flash Image (Nano Banana)
- **Modelo atual (legado):** Imagen 3
- **Durante migração:** Atualizar SDK, endpoints e parâmetros
- API: Google Generative AI SDK
- Endpoint: generativelanguage.googleapis.com

## Comandos Disponíveis

### Desenvolvimento
- `/review` - Code review automático
- `/test` - Rodar testes
- `/security` - Security scan
- `/design-review` - UI/UX review

### Migração
- `/migrate-feature` - Migrar feature do projeto antigo
- `/clean-code` - Limpar código migrado
- `/validate` - Validar feature migrada

## O Que Claude NÃO Deve Fazer
- ❌ Criar documentação excessiva
- ❌ Adicionar features não solicitadas
- ❌ Usar padrões não definidos aqui
- ❌ Ignorar testes
- ❌ Criar arquivos duplicados

## Fluxo de Trabalho

### Para Nova Feature
1. Planejar em /docs/features/[nome].md
2. Criar estrutura de pastas
3. Implementar com testes
4. Code review automático
5. Commit e PR

### Para Migração de Feature
1. Identificar feature no projeto antigo
2. Extrair código essencial
3. Refatorar seguindo padrões novos
4. Adicionar testes
5. Validar funcionamento
6. Deletar código antigo

## Checklist de PR
- [ ] Testes passando
- [ ] Code review automático OK
- [ ] Documentação atualizada (se necessário)
- [ ] Sem warnings do linter
- [ ] Build funcionando
