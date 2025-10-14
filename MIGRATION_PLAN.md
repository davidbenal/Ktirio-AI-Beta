# Plano de Migração Completo - Ktírio AI v2

**Data:** 13 de Outubro de 2025
**Status:** 🔴 AGUARDANDO APROVAÇÃO
**Projeto Origem:** `/Users/davidbenalcazarchang/Downloads/Ktirio AI __ App design (1)`
**Projeto Destino:** `Ktirio AI beta/`

---

## 📊 Análise do Projeto Antigo

### Inventário Completo

#### Frontend (src/)
- **App.tsx:** 522 linhas - Router manual, 15 views, estado complexo
- **Componentes principais:** 53 arquivos
  - 46 componentes UI (Radix UI) - **AVALIAR NECESSIDADE**
  - 7 componentes core (Editor, Gallery, Settings, etc)
- **Hooks:** 8 custom hooks (todos essenciais)
- **Lib:** 6 arquivos de integração (Firebase, Stripe, Gemini)
- **Services:** 1 arquivo (geminiService.ts)
- **Types:** 3 arquivos de definições TypeScript
- **Config:** 1 arquivo (pricing.ts)

#### Backend (functions/)
- **Cloud Functions:** 11 arquivos TypeScript
  - Auth: 1 function (onUserCreated)
  - Credits: 3 functions (operations, webhook, index)
  - Cron: 4 functions (2 jobs + 2 testes)
  - Config: 1 arquivo (plans.ts)
  - Scripts: 2 utilitários

#### Documentação
- **50 arquivos .md na raiz** (CAÓTICO!)
- **Duplicados:** ~15 arquivos (PT/EN, múltiplas versões de ETAPA)
- **Obsoletos:** ~8 arquivos (Clerk, migrações antigas)

#### Dependências
- **Total instalado:** 54 pacotes
- **Não utilizados:** 36 pacotes Radix UI + 10 outros (67% de bloat!)
- **Faltando:** lucide-react (usado mas não instalado)

### Qualidade do Código

#### ✅ Pontos Fortes
1. Backend bem estruturado e modular
2. TypeScript em todo o projeto
3. Hooks bem separados por responsabilidade
4. Sistema de créditos completo e funcional
5. Integração Firebase robusta

#### ⚠️ Débitos Técnicos
1. **App.tsx gigante** (522 linhas) - Múltiplas responsabilidades
2. **Sem testes** - 0% de cobertura
3. **36 dependências não usadas** - Bloat de package.json
4. **Documentação caótica** - 50 .md na raiz
5. **Arquivos duplicados** - Editor.tsx, geminiService.ts na raiz
6. **Sem linter configurado** - Código sem padrão consistente
7. **Logs commitados** - firebase-debug.log (1MB+)
8. **Componentes UI não utilizados** - 90% dos Radix UI
9. **Sem feature-based architecture** - Tudo misturado em /components

---

## 🎯 Estratégia de Migração

### Princípios
1. **Não copiar e colar** - Refatorar durante migração
2. **Feature-based structure** - Cada feature em pasta própria
3. **Testes obrigatórios** - 80% coverage mínimo
4. **Zero débito técnico** - Não migrar código problemático
5. **Gemini 2.5 Flash** - Atualizar API durante migração

### Abordagem
- **Bottom-up:** Começar pelas bases (lib, types, hooks)
- **Validação contínua:** Testar cada etapa antes de continuar
- **Documentação mínima:** Apenas o essencial

---

## 📋 Etapas de Migração

### ETAPA 0: Preparação e Setup (2h)
**Status:** 🟢 COMPLETO

#### Ações Concluídas
- ✅ Estrutura de pastas criada
- ✅ package.json com dependências essenciais
- ✅ tsconfig.json configurado
- ✅ .gitignore atualizado
- ✅ ESLint configurado
- ✅ Jest configurado
- ✅ Dependências instaladas (740 pacotes)

#### Próximo Passo
Criar arquivos de configuração base (Vite, Tailwind, Firebase)

---

### ETAPA 1: Infraestrutura Base (4-6h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 0
**Risco:** 🟢 BAIXO

#### 1.1 Configurações Base
- [ ] vite.config.ts
- [ ] tailwind.config.ts
- [ ] postcss.config.js
- [ ] index.html
- [ ] src/main.tsx (entry point)
- [ ] src/App.tsx (shell básico)

#### 1.2 Firebase Config
- [ ] Migrar firebase.json
- [ ] Migrar firestore.rules
- [ ] Migrar firestore.indexes.json
- [ ] Migrar storage.rules
- [ ] Migrar .env.example
- [ ] src/lib/firebase.ts (SDK initialization)

#### 1.3 Validação
- [ ] `npm run dev` funciona
- [ ] Firebase SDK conecta
- [ ] Hot reload funciona
- [ ] Build funciona

**Tempo estimado:** 4-6 horas
**Saída:** Projeto compila e conecta ao Firebase

---

### ETAPA 2: Types & Constants (2-3h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 1
**Risco:** 🟢 BAIXO

#### Arquivos a Migrar
```
src/types/
├── credits.ts       [MIGRAR DIRETO]
├── editor.ts        [MIGRAR DIRETO]
├── roles.ts         [MIGRAR DIRETO]
└── index.ts         [CRIAR - export all]

src/config/
└── pricing.ts       [MIGRAR DIRETO]
```

#### Ações
- [ ] Copiar types/ intacto (código já está bom)
- [ ] Copiar config/pricing.ts
- [ ] Criar barrel exports (index.ts)
- [ ] Validar com TypeScript (`npm run typecheck`)

#### Testes
- [ ] Types compilam sem erros
- [ ] Imports funcionam com path aliases

**Tempo estimado:** 2-3 horas
**Saída:** Sistema de tipos completo e validado

---

### ETAPA 3: Lib & Services (6-8h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 2
**Risco:** 🟡 MÉDIO (Gemini API update)

#### 3.1 Firebase Integrations
```
src/lib/
├── firebase.ts              [MIGRAR DIRETO]
├── firestore.ts             [MIGRAR DIRETO]
├── firestore-credits.ts     [MIGRAR DIRETO]
├── storage.ts               [MIGRAR DIRETO]
└── stripe.ts                [MIGRAR DIRETO]
```

#### 3.2 Gemini Service (REFATORAR)
```
src/services/
└── geminiService.ts         [REFATORAR para Gemini 2.5]
```

**Mudanças necessárias:**
- Atualizar de Imagen 3 para Gemini 2.5 Flash Image (Nano Banana)
- Atualizar endpoints
- Atualizar parâmetros da API
- Manter interface compatível

#### Testes Obrigatórios
- [ ] test-firebase.ts adaptado
- [ ] test-gemini.ts adaptado para Gemini 2.5
- [ ] Testar conexão Firebase
- [ ] Testar geração de imagem

**Tempo estimado:** 6-8 horas
**Risco:** API Gemini pode ter mudanças não documentadas
**Saída:** Integrações funcionando com novos modelos

---

### ETAPA 4: Hooks Essenciais (4-6h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 3
**Risco:** 🟢 BAIXO

#### Hooks a Migrar
```
src/hooks/
├── useAuth.ts               [MIGRAR + TESTES]
├── useCredits.ts            [MIGRAR + TESTES]
├── useFirebaseUser.ts       [MIGRAR + TESTES]
├── useProjects.ts           [MIGRAR + TESTES]
├── useImageGeneration.tsx   [REFATORAR + TESTES]
├── useImageUpload.ts        [MIGRAR + TESTES]
├── useCanvasDrawing.ts      [MIGRAR + TESTES]
├── useProgressiveHints.ts   [MIGRAR + TESTES]
└── index.ts                 [CRIAR - exports]
```

#### Testes Obrigatórios (Jest)
Cada hook precisa de:
- [ ] Teste unitário básico
- [ ] Mock de dependências (Firebase, etc)
- [ ] Coverage > 80%

**Exemplo:**
```typescript
// src/hooks/__tests__/useCredits.test.ts
describe('useCredits', () => {
  it('should deduct credits correctly', async () => {
    // test implementation
  });
});
```

**Tempo estimado:** 4-6 horas (incluindo testes)
**Saída:** 8 hooks testados e funcionando

---

### ETAPA 5: Cloud Functions (Backend) (6-8h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 3
**Risco:** 🟢 BAIXO (código já funciona)

#### 5.1 Estrutura Functions
```
functions/
├── package.json             [CRIAR NOVO]
├── tsconfig.json            [CRIAR]
└── src/
    ├── index.ts             [MIGRAR]
    ├── auth/
    │   └── onUserCreated.ts [MIGRAR DIRETO]
    ├── credits/
    │   ├── index.ts         [MIGRAR]
    │   ├── operations.ts    [MIGRAR]
    │   └── webhook.ts       [MIGRAR]
    ├── cron/
    │   ├── expireCreditPacks.ts           [MIGRAR]
    │   ├── resetSubscriptionCredits.ts    [MIGRAR]
    │   └── __tests__/                     [MIGRAR TESTES]
    ├── config/
    │   └── plans.ts         [MIGRAR]
    └── scripts/
        └── setup-cloud-scheduler.sh       [MIGRAR]
```

#### 5.2 Ações
- [ ] Criar functions/package.json (Firebase Functions v2)
- [ ] Migrar todas as functions intactas
- [ ] Migrar testes existentes
- [ ] Testar localmente com emulador

#### 5.3 Validação
- [ ] `npm run functions:build` funciona
- [ ] Emulador Firebase Functions roda
- [ ] Testes de cron jobs passam
- [ ] Webhook Stripe funciona localmente

**Tempo estimado:** 6-8 horas
**Saída:** Backend completo e testado

---

### ETAPA 6: Feature - Authentication (8-10h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 4
**Risco:** 🟢 BAIXO

#### Estrutura Feature-Based
```
src/features/authentication/
├── components/
│   ├── Login.tsx
│   ├── SignUp.tsx
│   ├── AuthProvider.tsx
│   └── __tests__/
├── hooks/
│   └── useAuth.ts           [JÁ MIGRADO - mover aqui]
├── types.ts
└── index.ts                 [Public API]
```

#### Componentes
- [ ] Login.tsx (do projeto antigo)
- [ ] SignUp.tsx (do projeto antigo)
- [ ] AuthProvider.tsx (do projeto antigo)
- [ ] Testes de componentes

#### Validação
- [ ] Login com email/senha funciona
- [ ] Login com Google OAuth funciona
- [ ] SignUp funciona
- [ ] Logout funciona
- [ ] Context provider funciona

**Tempo estimado:** 8-10 horas
**Saída:** Sistema de auth completo e testado

---

### ETAPA 7: Feature - Credits System (10-12h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 6
**Risco:** 🟢 BAIXO

#### Estrutura
```
src/features/credits/
├── components/
│   ├── CreditsBadge.tsx
│   ├── BuyCreditsModal.tsx
│   ├── CreditLimitModal.tsx
│   ├── PurchaseSuccessModal.tsx
│   ├── TrialEndedBanner.tsx
│   └── __tests__/
├── hooks/
│   └── useCredits.ts        [JÁ MIGRADO - mover aqui]
├── types.ts                 [JÁ MIGRADO - mover aqui]
└── index.ts
```

#### Componentes a Migrar
- [ ] CreditsBadge.tsx
- [ ] BuyCreditsModal.tsx (ignorar .v2.tsx, pegar a principal)
- [ ] CreditLimitModal.tsx
- [ ] PurchaseSuccessModal.tsx
- [ ] TrialEndedBanner.tsx
- [ ] Testes de todos os componentes

#### Integração
- [ ] Stripe Checkout funciona
- [ ] Webhook atualiza créditos
- [ ] UI atualiza em real-time (Firestore listener)

**Tempo estimado:** 10-12 horas
**Saída:** Sistema de créditos funcional end-to-end

---

### ETAPA 8: Feature - Image Editor (14-16h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 7
**Risco:** 🟡 MÉDIO (Gemini API, Canvas complexo)

#### Estrutura
```
src/features/image-editor/
├── components/
│   ├── Editor.tsx           [REFATORAR - 500 linhas!]
│   ├── EditorToolbar.tsx    [EXTRAIR do Editor]
│   ├── EditorCanvas.tsx     [EXTRAIR do Editor]
│   ├── ImageUploader.tsx    [EXTRAIR do Editor]
│   ├── GeneratedImagesList.tsx  [EXTRAIR]
│   ├── EditPromptModal.tsx
│   └── __tests__/
├── hooks/
│   ├── useImageGeneration.tsx   [JÁ MIGRADO - mover aqui]
│   ├── useImageUpload.ts        [JÁ MIGRADO - mover aqui]
│   └── useCanvasDrawing.ts      [JÁ MIGRADO - mover aqui]
├── services/
│   └── geminiService.ts     [JÁ MIGRADO - mover aqui]
├── types.ts                 [JÁ MIGRADO - mover aqui]
└── index.ts
```

#### Refatoração Necessária
**Editor.tsx atual tem 500+ linhas. Quebrar em:**
1. EditorToolbar (botões de controle)
2. EditorCanvas (visualização de imagem)
3. ImageUploader (drag & drop)
4. GeneratedImagesList (grid de variações)

#### Ações
- [ ] Refatorar Editor.tsx em subcomponentes
- [ ] Migrar EditPromptModal.tsx
- [ ] Atualizar para Gemini 2.5 Flash
- [ ] Testar geração de imagens
- [ ] Testes de componentes

#### Validação Crítica
- [ ] Upload de imagem funciona
- [ ] Geração com Gemini 2.5 funciona
- [ ] Canvas interativo funciona
- [ ] Histórico de gerações funciona
- [ ] Créditos são debitados corretamente

**Tempo estimado:** 14-16 horas
**Saída:** Editor funcional com novo modelo de IA

---

### ETAPA 9: Feature - Projects (8-10h)
**Prioridade:** 🟡 ALTA
**Dependências:** ETAPA 8
**Risco:** 🟢 BAIXO

#### Estrutura
```
src/features/projects/
├── components/
│   ├── Gallery.tsx
│   ├── GalleryConnected.tsx
│   ├── ProjectCard.tsx      [EXTRAIR]
│   ├── ProjectGrid.tsx      [EXTRAIR]
│   ├── EmptyStateGallery.tsx
│   └── __tests__/
├── hooks/
│   └── useProjects.ts       [JÁ MIGRADO - mover aqui]
└── index.ts
```

#### Componentes
- [ ] Refatorar Gallery.tsx
- [ ] Migrar GalleryConnected.tsx
- [ ] Criar ProjectCard (extrair de Gallery)
- [ ] Migrar EmptyStateGallery.tsx
- [ ] Testes

#### Features Adicionais (não existem no antigo)
- [ ] **CRIAR:** Busca de projetos (campo de texto)
- [ ] **CRIAR:** Exclusão de projetos (botão delete)

**Tempo estimado:** 8-10 horas
**Saída:** Sistema de projetos completo com busca e exclusão

---

### ETAPA 10: Feature - Settings (6-8h)
**Prioridade:** 🟡 ALTA
**Dependências:** ETAPA 9
**Risco:** 🟢 BAIXO

#### Estrutura
```
src/features/settings/
├── components/
│   ├── Settings.tsx         [REFATORAR]
│   ├── SettingsProfile.tsx  [EXTRAIR]
│   ├── SettingsBilling.tsx  [EXTRAIR]
│   ├── SettingsSecurity.tsx [EXTRAIR]
│   └── __tests__/
└── index.ts
```

#### Ações
- [ ] Migrar Settings.tsx (refatorar se necessário)
- [ ] Migrar componentes de settings
- [ ] Integração com Stripe Customer Portal
- [ ] Testes

**Tempo estimado:** 6-8 horas
**Saída:** Página de configurações funcional

---

### ETAPA 11: Feature - Onboarding (6-8h)
**Prioridade:** 🟢 MÉDIA
**Dependências:** ETAPA 10
**Risco:** 🟢 BAIXO

#### Estrutura
```
src/features/onboarding/
├── components/
│   ├── WelcomeScreen.tsx
│   ├── FeatureTour.tsx
│   ├── FirstProjectGuide.tsx
│   ├── ProgressiveHint.tsx
│   └── __tests__/
├── hooks/
│   └── useProgressiveHints.ts   [JÁ MIGRADO - mover aqui]
└── index.ts
```

#### Ações
- [ ] Migrar WelcomeScreen.tsx
- [ ] Migrar FeatureTour.tsx
- [ ] Migrar FirstProjectGuide.tsx
- [ ] Migrar ProgressiveHint.tsx
- [ ] Simplificar lógica de hints (muito complexa atualmente)
- [ ] Testes

**Tempo estimado:** 6-8 horas
**Saída:** Sistema de onboarding completo

---

### ETAPA 12: Feature - Pricing & Monetization (6-8h)
**Prioridade:** 🟡 ALTA
**Dependências:** ETAPA 11
**Risco:** 🟢 BAIXO

#### Estrutura
```
src/features/pricing/
├── components/
│   ├── Pricing.tsx
│   ├── SubscriptionPricing.tsx
│   ├── UpgradeModal.tsx
│   ├── SoftPaywall.tsx
│   ├── FeatureLockModal.tsx
│   ├── UpgradeSuccess.tsx
│   ├── UpgradeCanceled.tsx
│   └── __tests__/
└── index.ts
```

#### Ações
- [ ] Migrar Pricing.tsx
- [ ] Migrar SubscriptionPricing.tsx
- [ ] Migrar UpgradeModal.tsx
- [ ] Migrar SoftPaywall.tsx (ignorar .example.tsx)
- [ ] Migrar FeatureLockModal.tsx
- [ ] Migrar UpgradeSuccess.tsx
- [ ] Migrar UpgradeCanceled.tsx
- [ ] Testes

**Tempo estimado:** 6-8 horas
**Saída:** Sistema de monetização completo

---

### ETAPA 13: UI Components Library (4-6h)
**Prioridade:** 🟢 MÉDIA
**Dependências:** Todas as features
**Risco:** 🟢 BAIXO

#### Análise
Projeto antigo tem **46 componentes UI**, mas **90% não são usados**.

#### Estratégia
**APENAS migrar componentes UI realmente usados pelas features.**

#### Processo
1. Rodar grep em todas as features migradas
2. Identificar quais componentes UI são importados
3. Migrar APENAS esses (estimativa: ~10-15 componentes)

#### Componentes Essenciais (estimativa)
```
src/components/ui/
├── button.tsx
├── card.tsx
├── dialog.tsx
├── input.tsx
├── badge.tsx
├── tabs.tsx
├── separator.tsx
├── alert.tsx
├── tooltip.tsx
├── select.tsx
└── ... (5-10 outros realmente usados)
```

#### Ações
- [ ] Grep em src/features/** por imports de UI
- [ ] Listar componentes realmente usados
- [ ] Migrar apenas necessários
- [ ] Testar em storybook (opcional)

**Tempo estimado:** 4-6 horas
**Saída:** UI library enxuta e funcional

---

### ETAPA 14: App Shell & Routing (6-8h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 13
**Risco:** 🟡 MÉDIO (refatoração grande)

#### App.tsx Atual
- 522 linhas (MUITO GRANDE!)
- Router manual (sem React Router)
- 15+ estados locais
- Lógica misturada com UI

#### Estratégia de Refatoração
**Quebrar App.tsx em múltiplos arquivos:**

```
src/
├── App.tsx                  [SHELL - 50 linhas]
├── Router.tsx               [ROUTING LOGIC]
├── layouts/
│   ├── AuthLayout.tsx       [Login/SignUp layout]
│   └── AppLayout.tsx        [Main app layout]
└── pages/
    ├── GalleryPage.tsx      [Wrapper de GalleryConnected]
    ├── EditorPage.tsx       [Wrapper de Editor]
    ├── SettingsPage.tsx     [Wrapper de Settings]
    ├── PricingPage.tsx      [Wrapper de Pricing]
    └── WelcomePage.tsx      [Wrapper de WelcomeScreen]
```

#### Decisão: React Router?
**Recomendação:** SIM, adicionar React Router v7

**Motivos:**
- URLs navegáveis (melhor UX)
- Browser history
- Deep linking
- SEO (se SSR no futuro)

#### Ações
- [ ] Instalar react-router-dom
- [ ] Criar Router.tsx com rotas
- [ ] Criar layouts (AuthLayout, AppLayout)
- [ ] Criar page wrappers
- [ ] Refatorar App.tsx para shell mínimo
- [ ] Migrar lógica de estado para contexts/hooks
- [ ] Testes de navegação

**Tempo estimado:** 6-8 horas
**Saída:** App com roteamento limpo e organizado

---

### ETAPA 15: Admin Features (4-6h)
**Prioridade:** 🔵 BAIXA
**Dependências:** ETAPA 14
**Risco:** 🟢 BAIXO

#### Estrutura
```
src/features/admin/
├── components/
│   ├── Dashboard.tsx
│   ├── UsersTable.tsx
│   ├── CouponsManager.tsx
│   └── TrialLinksManager.tsx
└── index.ts
```

#### Ações
- [ ] Migrar componentes admin (se existirem no antigo)
- [ ] Proteger rotas com role check
- [ ] Testes

**Tempo estimado:** 4-6 horas
**Saída:** Dashboard admin funcional

---

### ETAPA 16: Testing & Quality (8-12h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 15
**Risco:** 🟢 BAIXO

#### Objetivos
- Cobertura de testes: 80%+
- 0 erros de linter
- 0 erros de TypeScript
- Build de produção funciona

#### Ações
- [ ] Rodar `npm run test:coverage`
- [ ] Adicionar testes onde coverage < 80%
- [ ] Rodar `npm run lint`
- [ ] Corrigir todos os erros de lint
- [ ] Rodar `npm run typecheck`
- [ ] Corrigir erros de tipo
- [ ] Rodar `npm run build`
- [ ] Corrigir erros de build

**Tempo estimado:** 8-12 horas
**Saída:** Projeto com qualidade alta e testado

---

### ETAPA 17: Documentation (4-6h)
**Prioridade:** 🟢 MÉDIA
**Dependências:** ETAPA 16
**Risco:** 🟢 BAIXO

#### Documentação Mínima
Seguindo princípio "Documentação Mínima - Apenas o essencial":

```
docs/
├── setup/
│   ├── firebase-setup.md    [Consolidar do antigo]
│   ├── gemini-setup.md      [NOVO - Gemini 2.5]
│   └── stripe-setup.md      [Consolidar do antigo]
├── guides/
│   ├── development.md       [Como rodar localmente]
│   ├── deployment.md        [Como fazer deploy]
│   └── testing.md           [Como rodar testes]
└── features/
    └── [auto-gerado dos index.ts]
```

#### Ações
- [ ] Consolidar docs de setup do projeto antigo
- [ ] Criar guia de desenvolvimento
- [ ] Criar guia de deployment
- [ ] Atualizar README.md principal

**Tempo estimado:** 4-6 horas
**Saída:** Documentação essencial e organizada

---

### ETAPA 18: Deploy & Validation (4-6h)
**Prioridade:** 🔴 CRÍTICA
**Dependências:** ETAPA 17
**Risco:** 🟡 MÉDIO (primeiro deploy)

#### Checklist de Deploy
- [ ] Build de produção funciona localmente
- [ ] Variáveis de ambiente configuradas
- [ ] Firebase project configurado
- [ ] Firestore rules deployadas
- [ ] Storage rules deployadas
- [ ] Cloud Functions deployadas
- [ ] Frontend deployado (Firebase Hosting)
- [ ] DNS configurado (se necessário)

#### Validação End-to-End
- [ ] Login funciona em produção
- [ ] Geração de imagem com Gemini 2.5 funciona
- [ ] Compra de créditos funciona
- [ ] Stripe webhook funciona
- [ ] Todos os fluxos críticos funcionam

#### Rollback Plan
- Manter projeto antigo funcionando até validação completa
- Se erro crítico: reverter DNS para projeto antigo

**Tempo estimado:** 4-6 horas
**Saída:** Projeto em produção e validado

---

## ⚠️ Riscos Identificados

### 🔴 Riscos CRÍTICOS

#### 1. API Gemini 2.5 Flash (Nano Banana)
**Problema:** Mudança de Imagen 3 para Gemini 2.5 pode ter breaking changes
**Impacto:** Feature principal não funciona
**Mitigação:**
- Testar API Gemini 2.5 antes de migrar features
- Manter fallback para Imagen 3 se necessário
- Criar testes de integração robustos

#### 2. App.tsx Refatoração
**Problema:** 522 linhas de lógica complexa, fácil quebrar algo
**Impacto:** App não funciona
**Mitigação:**
- Refatorar incrementalmente
- Testar cada mudança
- Manter logs detalhados

#### 3. Stripe Webhooks em Produção
**Problema:** Webhooks podem não funcionar na primeira vez
**Impacto:** Créditos não são adicionados após compra
**Mitigação:**
- Testar com Stripe CLI localmente primeiro
- Ter logs detalhados de webhooks
- Monitorar Stripe Dashboard nas primeiras compras

### 🟡 Riscos MÉDIOS

#### 4. Dependências Conflitantes
**Problema:** Projeto novo pode ter versões incompatíveis
**Impacto:** Build quebra
**Mitigação:**
- Instalar dependências incrementalmente
- Testar build após cada adição

#### 5. Firebase Permissions
**Problema:** Firestore rules podem bloquear operações
**Impacto:** Features não funcionam
**Mitigação:**
- Migrar rules primeiro
- Testar com usuários de diferentes roles

### 🟢 Riscos BAIXOS

#### 6. Testes Não Cobrem Tudo
**Problema:** Cobertura < 80% em algumas áreas
**Impacto:** Bugs não detectados
**Mitigação:**
- Adicionar testes incrementalmente
- Focar em fluxos críticos primeiro

---

## ⏱️ Estimativa de Tempo

### Por Etapa

| Etapa | Descrição | Tempo | Prioridade |
|-------|-----------|-------|------------|
| 0 | Preparação e Setup | 2h | 🔴 Completo |
| 1 | Infraestrutura Base | 4-6h | 🔴 Crítica |
| 2 | Types & Constants | 2-3h | 🔴 Crítica |
| 3 | Lib & Services | 6-8h | 🔴 Crítica |
| 4 | Hooks Essenciais | 4-6h | 🔴 Crítica |
| 5 | Cloud Functions | 6-8h | 🔴 Crítica |
| 6 | Feature - Authentication | 8-10h | 🔴 Crítica |
| 7 | Feature - Credits | 10-12h | 🔴 Crítica |
| 8 | Feature - Image Editor | 14-16h | 🔴 Crítica |
| 9 | Feature - Projects | 8-10h | 🟡 Alta |
| 10 | Feature - Settings | 6-8h | 🟡 Alta |
| 11 | Feature - Onboarding | 6-8h | 🟢 Média |
| 12 | Feature - Pricing | 6-8h | 🟡 Alta |
| 13 | UI Components | 4-6h | 🟢 Média |
| 14 | App Shell & Routing | 6-8h | 🔴 Crítica |
| 15 | Admin Features | 4-6h | 🔵 Baixa |
| 16 | Testing & Quality | 8-12h | 🔴 Crítica |
| 17 | Documentation | 4-6h | 🟢 Média |
| 18 | Deploy & Validation | 4-6h | 🔴 Crítica |

### Total
- **Mínimo:** 102 horas (~13 dias úteis, 8h/dia)
- **Máximo:** 135 horas (~17 dias úteis, 8h/dia)
- **Médio:** ~118 horas (~15 dias úteis)

### Por Sprints (2 semanas cada)

#### Sprint 1 (Semanas 1-2): Fundação
- Etapas 0-5: Base técnica
- **Tempo:** 24-33h
- **Entrega:** Infraestrutura + Backend funcionando

#### Sprint 2 (Semanas 3-4): Features Core
- Etapas 6-8: Auth + Credits + Editor
- **Tempo:** 32-38h
- **Entrega:** Features críticas funcionando

#### Sprint 3 (Semanas 5-6): Features Secundárias
- Etapas 9-12: Projects + Settings + Onboarding + Pricing
- **Tempo:** 26-34h
- **Entrega:** Todas as features funcionando

#### Sprint 4 (Semanas 7-8): Polimento
- Etapas 13-18: UI + Routing + Testing + Deploy
- **Tempo:** 30-36h
- **Entrega:** Projeto completo em produção

---

## 📋 Critérios de Sucesso

### Por Etapa
Cada etapa deve ter:
- ✅ Código compilando sem erros
- ✅ Testes passando (onde aplicável)
- ✅ Lint sem erros
- ✅ Funcionalidade validada manualmente

### Final (Projeto Completo)
- ✅ Todas as features funcionando
- ✅ Cobertura de testes > 80%
- ✅ 0 erros de TypeScript
- ✅ 0 erros de ESLint
- ✅ Build de produção funciona
- ✅ Deploy funcionando
- ✅ Validação end-to-end completa
- ✅ Performance aceitável (load < 3s)
- ✅ Gemini 2.5 Flash funcionando

---

## 🚦 Decisões Pendentes

### 1. React Router
**Pergunta:** Adicionar React Router v7?
**Recomendação:** SIM
**Motivo:** Melhor UX, navegação real, URLs amigáveis

### 2. Migrar Tudo ou MVP Primeiro?
**Pergunta:** Migrar features admin e onboarding agora ou depois?
**Recomendação:** MVP primeiro (etapas 0-10 + 14-18)
**Motivo:** Validar core antes de features secundárias

### 3. Manter Projeto Antigo?
**Pergunta:** Deletar projeto antigo após migração?
**Recomendação:** Manter por 30 dias
**Motivo:** Fallback se algo crítico falhar

---

## 📊 Métricas de Acompanhamento

### Durante Migração
- [ ] Etapas concluídas / Total
- [ ] Testes escritos / Total esperado
- [ ] Cobertura de testes atual
- [ ] Erros de lint pendentes
- [ ] Erros de TypeScript pendentes
- [ ] Componentes migrados / Total necessário

### Pós-Deploy
- [ ] Performance (Load time)
- [ ] Taxa de erro (Error rate)
- [ ] Disponibilidade (Uptime)
- [ ] Custo de API (Gemini calls)
- [ ] Conversão de créditos

---

## 🎯 Próximas Ações (Após Aprovação)

1. **Confirmar plano** - Aprovação deste documento
2. **Criar branch** - `git checkout -b migration/v2`
3. **Iniciar ETAPA 1** - Infraestrutura Base
4. **Daily updates** - Reportar progresso diário
5. **Code review** - Após cada 2-3 etapas

---

## 📝 Notas Finais

### O Que NÃO Será Migrado
- ❌ 50 arquivos .md da raiz (consolidar em docs/)
- ❌ 36 dependências não utilizadas
- ❌ Arquivos duplicados (Editor.tsx, geminiService.ts na raiz)
- ❌ Logs commitados
- ❌ Projeto ktirio-ai/ (Next.js não usado)
- ❌ Componentes .example.tsx e .v2.tsx
- ❌ Componentes UI não utilizados (~90% dos Radix UI)

### O Que Será Melhorado
- ✅ Estrutura feature-based
- ✅ Testes em todos os lugares (80%+ coverage)
- ✅ App.tsx refatorado (522 → 50 linhas)
- ✅ Gemini 2.5 Flash (Nano Banana)
- ✅ React Router para navegação
- ✅ ESLint configurado e sem erros
- ✅ Documentação organizada
- ✅ Zero débito técnico

---

**Status:** 🔴 AGUARDANDO APROVAÇÃO
**Próximo Passo:** Revisar e aprovar este plano
**Tempo Total Estimado:** 15 dias úteis (118 horas)
**Data de Conclusão Estimada:** ~30 de Outubro de 2025

---

**Aprovado por:** _________________
**Data de Aprovação:** _________________
**Observações:** _________________
