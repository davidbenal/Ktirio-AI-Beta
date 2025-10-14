# Arquitetura Ktírio AI v2

**Versão:** 2.0
**Status:** Em Desenvolvimento
**Última Atualização:** 12 de Outubro de 2025

---

## 🎯 Visão Geral

Ktírio AI é uma plataforma de geração e edição de imagens baseada em IA, focada em design de interiores e arquitetura. O sistema permite que usuários façam upload de imagens, gerem variações com IA e gerenciem projetos com um sistema de créditos baseado em assinaturas.

### Propósito
Democratizar o design de interiores através de IA generativa, permitindo que qualquer pessoa visualize e experimente diferentes estilos e layouts para seus espaços.

---

## 🏗️ Stack Técnico

### Frontend
- **Framework:** React 18.3.1 com TypeScript
- **Build Tool:** Vite 6.3.5
- **Estilização:** Tailwind CSS (via @tailwindcss/postcss)
- **Roteamento:** Estado interno (não usa React Router no App.tsx principal)
- **State Management:** React Hooks (useState, useContext)
- **UI Components:** Custom components + Radix UI primitives (parcial)
- **Icons:** lucide-react

### Backend
- **Runtime:** Node.js 18
- **Serverless:** Firebase Cloud Functions (2nd gen)
- **Language:** TypeScript
- **Framework:** Express.js (embutido nas functions)

### Banco de Dados & Storage
- **Database:** Cloud Firestore (NoSQL)
- **Auth:** Firebase Authentication (Google OAuth + Email/Password)
- **File Storage:** Firebase Storage
- **Hosting:** Firebase Hosting

### Integrações de IA
- **Geração de Imagens:** Google Gemini AI
  - **Modelo atual:** Imagen 3 (`imagen-3.0-generate-001`, `imagen-3.0-fast-generate-001`)
  - **⚠️ MIGRAR PARA:** Gemini 2.5 Flash Image (Nano Banana)
  - API: `@google/generative-ai` v0.24.1+
- **Processamento:** Google AI Studio

### Pagamentos
- **Processador:** Stripe
- **SDK:** `stripe` v19.1.0
- **Webhooks:** Stripe Webhooks via svix v1.15.0
- **Checkout:** Stripe Checkout Sessions
- **Billing Portal:** Stripe Customer Portal

### DevOps & Tooling
- **CI/CD:** Firebase CLI para deploy
- **Environment:** dotenv para variáveis
- **Package Manager:** npm
- **Linting:** (a configurar - ESLint recomendado)
- **Testing:** (a configurar - Vitest recomendado)

---

## 📁 Estrutura de Pastas

### Estrutura Atual (Pós-Refatoração)

```
ktirio-ai/
├── .claude/                      # Claude Code configurations
│   ├── commands/                # Slash commands personalizados
│   ├── settings.local.json     # Configurações locais
│   └── subagents/              # (futuro) Agentes especializados
│
├── docs/                        # Documentação técnica
│   ├── ARCHITECTURE.md         # Este arquivo - visão geral
│   ├── API.md                  # Documentação de endpoints
│   ├── WORKFLOWS.md            # Workflows de desenvolvimento
│   ├── /setup                  # Guias de configuração inicial
│   │   ├── firebase-setup.md
│   │   ├── gemini-setup.md
│   │   ├── stripe-webhooks.md
│   │   └── authentication.md
│   ├── /guides                 # Guias de integração
│   │   ├── frontend-integration.md
│   │   ├── backend-integration.md
│   │   ├── deployment.md
│   │   └── canvas-integration.md
│   └── /etapas                 # Histórico de desenvolvimento
│       ├── etapa-1-estrutura.md
│       ├── etapa-2-stripe.md
│       ├── etapa-3-resumo.md
│       ├── etapa-4-resumo.md
│       └── etapa-5-resumo.md
│
├── src/                         # Código fonte frontend
│   ├── App.tsx                 # Componente raiz
│   ├── main.tsx                # Entry point
│   │
│   ├── /components             # Componentes React (53 arquivos)
│   │   ├── /ui                # Componentes UI base
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   └── ... (30+ componentes)
│   │   │
│   │   ├── /admin             # Componentes admin
│   │   │   ├── Dashboard.tsx
│   │   │   ├── UsersTable.tsx
│   │   │   ├── CouponsManager.tsx
│   │   │   └── TrialLinksManager.tsx
│   │   │
│   │   ├── /figma             # Componentes Figma-específicos
│   │   │   └── ImageWithFallback.tsx
│   │   │
│   │   ├── AuthProvider.tsx   # Context de autenticação
│   │   ├── Editor.tsx         # Editor principal
│   │   ├── Gallery.tsx        # Galeria de projetos
│   │   ├── GalleryConnected.tsx  # Galeria com Firebase
│   │   ├── Settings.tsx       # Configurações
│   │   ├── Pricing.tsx        # Página de pricing
│   │   │
│   │   ├── Login.tsx          # Autenticação
│   │   ├── SignUp.tsx
│   │   │
│   │   ├── WelcomeScreen.tsx  # Onboarding
│   │   ├── FeatureTour.tsx
│   │   ├── FirstProjectGuide.tsx
│   │   │
│   │   ├── BuyCreditsModal.tsx      # Sistema de créditos
│   │   ├── CreditLimitModal.tsx
│   │   ├── CreditsBadge.tsx
│   │   ├── PurchaseSuccessModal.tsx
│   │   │
│   │   ├── SoftPaywall.tsx    # Paywalls
│   │   ├── UpgradeModal.tsx
│   │   ├── FeatureLockModal.tsx
│   │   │
│   │   ├── TrialEndedBanner.tsx     # Banners
│   │   ├── ProgressiveHint.tsx      # Hints
│   │   │
│   │   └── Toast*.tsx         # Sistema de notificações
│   │
│   ├── /hooks                 # Custom React Hooks
│   │   ├── useAuth.ts         # Autenticação
│   │   ├── useCredits.ts      # Sistema de créditos
│   │   ├── useProjects.ts     # Gerenciamento de projetos
│   │   ├── useImageGeneration.tsx  # Geração de imagens
│   │   ├── useImageUpload.ts  # Upload de imagens
│   │   ├── useFirebaseUser.ts # Dados do usuário
│   │   ├── useCanvasDrawing.ts     # Canvas interativo
│   │   └── useProgressiveHints.ts  # Sistema de hints
│   │
│   ├── /lib                   # Bibliotecas e utilitários
│   │   ├── firebase.ts        # Configuração Firebase
│   │   ├── firestore.ts       # Helpers Firestore
│   │   ├── firestore-credits.ts  # Operações de créditos
│   │   ├── storage.ts         # Firebase Storage
│   │   └── gemini.ts          # Cliente Gemini AI
│   │
│   ├── /services              # Serviços externos
│   │   └── geminiService.ts   # Serviço de geração de imagens
│   │
│   ├── /types                 # Definições TypeScript
│   │   ├── credits.ts         # Types do sistema de créditos
│   │   ├── editor.ts          # Types do editor
│   │   └── roles.ts           # Types de permissões
│   │
│   ├── /config                # Configurações
│   │   └── pricing.ts         # Planos e preços
│   │
│   ├── /pages                 # Páginas (não usadas no App.tsx atual)
│   │   ├── SignInPage.tsx
│   │   ├── SignUpPage.tsx
│   │   ├── PricingPage.tsx
│   │   ├── CheckoutSuccessPage.tsx
│   │   └── PaymentSuccessPage.tsx
│   │
│   ├── /examples              # Exemplos de uso
│   │   └── GalleryWithFirebase.tsx
│   │
│   └── /assets                # (não existe ainda - futuro)
│
├── functions/                  # Cloud Functions (Backend)
│   ├── src/
│   │   ├── index.ts           # Export de todas as functions
│   │   │
│   │   ├── /auth              # Functions de autenticação
│   │   │   └── onUserCreated.ts  # Trigger ao criar usuário
│   │   │
│   │   ├── /credits           # Sistema de créditos
│   │   │   ├── index.ts       # Exports
│   │   │   ├── operations.ts  # CRUD de créditos
│   │   │   ├── webhook.ts     # Stripe webhook handler
│   │   │   └── /__tests__/   # Testes unitários
│   │   │
│   │   ├── /cron              # Tarefas agendadas
│   │   │   ├── expireCreditPacks.ts     # Expirar créditos
│   │   │   ├── resetSubscriptionCredits.ts  # Renovar assinaturas
│   │   │   └── /__tests__/   # Testes de cron jobs
│   │   │
│   │   ├── /config            # Configurações backend
│   │   │   └── plans.ts       # Definição de planos
│   │   │
│   │   └── /scripts           # Scripts utilitários
│   │       ├── setup-cloud-scheduler.sh
│   │       └── validate-config.ts
│   │
│   ├── lib/                   # Código compilado (não commitado)
│   ├── package.json           # Dependências backend
│   └── tsconfig.json          # Config TypeScript backend
│
├── scripts/                    # Scripts de automação
│   ├── update-user-role.js    # Atualizar roles de usuários
│   └── check-env.ts           # Validar variáveis de ambiente
│
├── tests/                      # Testes (frontend e integração)
│   ├── test-env.ts            # Teste de env vars
│   ├── test-firebase.ts       # Teste de conexão Firebase
│   ├── test-gemini.ts         # Teste de API Gemini
│   └── test-gemini-models.ts  # Teste de modelos disponíveis
│
├── .firebase/                  # Cache do Firebase (não commitado)
├── .git/                       # Controle de versão
├── node_modules/               # Dependências (não commitado)
│
├── .env                        # Variáveis de ambiente (não commitado)
├── .env.local                  # Vars locais (não commitado)
├── .env.example                # Template de variáveis
├── .gitignore                  # Arquivos ignorados
├── .firebaserc                 # Config do projeto Firebase
│
├── firebase.json               # Config Firebase Hosting + Functions
├── firestore.rules             # Regras de segurança Firestore
├── firestore.indexes.json      # Índices do Firestore
├── storage.rules               # Regras de segurança Storage
│
├── package.json                # Dependências frontend
├── package-lock.json           # Lock de dependências
├── tsconfig.json               # Config TypeScript (implícito - via Vite)
├── vite.config.ts              # Config Vite
├── index.html                  # HTML entry point
│
├── README.md                   # Documentação inicial
├── AUDIT.md                    # Relatório de auditoria
├── ARCHITECTURE.md             # Este arquivo
└── DEVELOPMENT.md              # (futuro) Guia de desenvolvimento
```

---

## 🏛️ Arquitetura de Sistema

### Diagrama de Alto Nível

```
┌─────────────────────────────────────────────────────────────────┐
│                         USUÁRIO                                  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Gallery    │  │    Editor    │  │   Settings   │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│         │                  │                  │                  │
│         └──────────────────┴──────────────────┘                  │
│                             │                                    │
│                    ┌────────┴─────────┐                         │
│                    │  AuthProvider    │                         │
│                    │  (Context API)   │                         │
│                    └────────┬─────────┘                         │
└─────────────────────────────┼─────────────────────────────────┘
                              │
                              │ Firebase SDK
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FIREBASE PLATFORM                             │
│                                                                  │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐ │
│  │  Authentication  │  │    Firestore     │  │   Storage    │ │
│  │  (Auth SDK)      │  │    (Database)    │  │   (Files)    │ │
│  └────────┬─────────┘  └────────┬─────────┘  └──────┬───────┘ │
│           │                     │                     │         │
│           └─────────────────────┴─────────────────────┘         │
│                             │                                   │
│                             ▼                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │            CLOUD FUNCTIONS (Backend)                     │  │
│  │                                                           │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │  │
│  │  │   Credits    │  │   Webhooks   │  │  Cron Jobs   │  │  │
│  │  │  Operations  │  │   (Stripe)   │  │   (Expiry)   │  │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS
            ┌─────────────────┼─────────────────┐
            ▼                 ▼                 ▼
    ┌───────────────┐ ┌───────────────┐ ┌───────────────┐
    │  Stripe API   │ │  Gemini API   │ │  Google AI    │
    │  (Payments)   │ │  (Images)     │ │  Studio       │
    └───────────────┘ └───────────────┘ └───────────────┘
```

### Fluxo de Dados Principal

#### 1. Autenticação
```
User → Firebase Auth → onUserCreated (Cloud Function) → Create Firestore Doc
```

#### 2. Geração de Imagem
```
User Upload → Storage → Editor Component → geminiService
→ Gemini API → Generated Image → Storage → Firestore → UI Update
```

#### 3. Sistema de Créditos
```
User Action → Check Credits → Deduct Credits → Update Firestore
                 ↓ (insufficient)
            Open Paywall → Stripe Checkout → Webhook
            → Cloud Function → Add Credits → Update UI
```

#### 4. Assinatura/Compra
```
User → Pricing Page → Stripe Checkout → Payment → Webhook
→ stripeWebhook (Cloud Function) → Update Firestore → Sync Credits
```

---

## 🗄️ Modelo de Dados (Firestore)

### Coleções Principais

#### 1. `users/{userId}`
```typescript
{
  uid: string;              // Firebase Auth UID
  email: string;
  displayName: string | null;
  photoURL: string | null;
  role: 'user' | 'admin' | 'owner';

  // Créditos
  credits: number;          // Créditos disponíveis
  creditsUsed: number;      // Total de créditos usados

  // Assinatura
  subscription: {
    status: 'active' | 'canceled' | 'past_due' | null;
    plan: 'free' | 'hobby' | 'pro' | 'business';
    stripeCustomerId: string;
    stripeSubscriptionId: string;
    currentPeriodEnd: Timestamp;
  } | null;

  // Metadados
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastLogin: Timestamp;
}
```

#### 2. `users/{userId}/creditPacks/{packId}`
Subcoleção para rastreamento de pacotes de créditos avulsos.

```typescript
{
  amount: number;           // Quantidade de créditos
  remaining: number;        // Créditos restantes
  purchaseDate: Timestamp;
  expiryDate: Timestamp;    // Data de expiração
  status: 'active' | 'expired' | 'consumed';
  stripePaymentIntentId: string;
  price: number;            // Preço pago
  currency: string;         // 'brl' | 'usd'
}
```

#### 3. `projects/{projectId}`
```typescript
{
  userId: string;           // Owner do projeto
  name: string;
  description?: string;

  // Imagens
  originalImage: {
    url: string;            // Storage URL
    path: string;           // Storage path
    width: number;
    height: number;
  };

  generatedImages: Array<{
    id: string;
    url: string;
    path: string;
    prompt: string;
    model: string;          // 'imagen-3.0-generate-001'
    creditsUsed: number;
    createdAt: Timestamp;
  }>;

  // Metadados
  status: 'draft' | 'processing' | 'completed' | 'error';
  createdAt: Timestamp;
  updatedAt: Timestamp;

  // Tags/Categorias (futuro)
  tags?: string[];
  category?: 'interior' | 'exterior' | 'landscape';
}
```

#### 4. `creditTransactions/{transactionId}`
Log de todas as transações de crédito.

```typescript
{
  userId: string;
  type: 'purchase' | 'subscription_renewal' | 'usage' | 'refund' | 'admin_adjustment';
  amount: number;           // Positivo = ganho, Negativo = gasto
  balance: number;          // Saldo após transação

  // Contexto
  reason?: string;          // Ex: "Image generation", "Monthly renewal"
  projectId?: string;       // Se aplicável

  // Stripe (se aplicável)
  stripePaymentIntentId?: string;
  stripeSubscriptionId?: string;

  createdAt: Timestamp;
}
```

#### 5. `stripeWebhooks/{webhookId}` (Log)
```typescript
{
  eventType: string;        // 'checkout.session.completed', etc
  eventId: string;          // Stripe event ID
  processed: boolean;
  error?: string;
  payload: object;          // Dados do webhook
  createdAt: Timestamp;
}
```

### Índices do Firestore

```javascript
// firestore.indexes.json
{
  "indexes": [
    {
      "collectionGroup": "projects",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    },
    {
      "collectionGroup": "creditTransactions",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    }
  ]
}
```

---

## 🔐 Segurança & Permissões

### Firestore Security Rules (Resumo)

```javascript
// users/{userId}
match /users/{userId} {
  // Usuário pode ler/escrever seus próprios dados
  allow read, write: if request.auth.uid == userId;

  // Admins podem ler todos
  allow read: if isAdmin();
}

// projects/{projectId}
match /projects/{projectId} {
  // Usuário pode ler/escrever seus próprios projetos
  allow read, write: if request.auth.uid == resource.data.userId;

  // Criar projeto (validar ownership)
  allow create: if request.auth.uid == request.resource.data.userId;
}

// creditTransactions
match /creditTransactions/{transactionId} {
  // Apenas leitura pelo owner
  allow read: if request.auth.uid == resource.data.userId;

  // Escrita apenas por Cloud Functions
  allow write: if false;
}
```

### Cloud Functions Authentication

Todas as Cloud Functions HTTP requerem autenticação:
```typescript
// Verificação de token Firebase
const idToken = request.headers.authorization?.split('Bearer ')[1];
const decodedToken = await admin.auth().verifyIdToken(idToken);
```

### Storage Rules

```javascript
match /users/{userId}/projects/{projectId}/{allPaths=**} {
  // Usuário pode ler/escrever seus próprios arquivos
  allow read, write: if request.auth.uid == userId;
}
```

---

## 🔌 APIs & Integrações

### Firebase Cloud Functions

#### 1. **Credit Operations** (`/credits`)

**GET** `/credits/:userId`
- Retorna saldo de créditos do usuário
- Auth: Firebase ID Token
- Response: `{ credits: number }`

**POST** `/credits/deduct`
- Deduz créditos após uso
- Body: `{ userId, amount, reason, projectId? }`
- Auth: Firebase ID Token
- Response: `{ success: boolean, newBalance: number }`

**POST** `/credits/add`
- Adiciona créditos (admin only)
- Body: `{ userId, amount, reason }`
- Auth: Firebase ID Token + Admin role
- Response: `{ success: boolean, newBalance: number }`

#### 2. **Stripe Webhook** (`/stripeWebhook`)

**POST** `/stripeWebhook`
- Recebe eventos do Stripe
- Auth: Stripe Signature (svix)
- Events:
  - `checkout.session.completed` → Adicionar créditos ou ativar assinatura
  - `customer.subscription.updated` → Atualizar status de assinatura
  - `customer.subscription.deleted` → Cancelar assinatura
  - `invoice.payment_succeeded` → Renovar créditos mensais
  - `invoice.payment_failed` → Marcar pagamento como falho

#### 3. **User Creation** (`onUserCreated` - Trigger)

- Trigger: `onCreate` em Firebase Auth
- Ação: Criar documento `/users/{uid}` com dados iniciais
- Créditos iniciais: 5 (trial)

#### 4. **Cron Jobs** (Agendados)

**`expireCreditPacks`** (diário às 00:00 UTC)
- Expira credit packs antigos
- Atualiza status para 'expired'
- Remove créditos expirados do saldo

**`resetSubscriptionCredits`** (diário às 00:00 UTC)
- Verifica assinaturas ativas
- Renova créditos mensais se período resetou
- Registra transação de renovação

### APIs Externas

#### 1. **Google Gemini (Imagen 3)**

**Endpoint:** `generativelanguage.googleapis.com`

**Modelos:**
- `imagen-3.0-generate-001` - Alta qualidade (lento)
- `imagen-3.0-fast-generate-001` - Rápido (menor qualidade)

**Request:**
```typescript
{
  prompt: string;           // Descrição da imagem
  model: string;            // Modelo a usar
  numImages: number;        // 1-8
  aspectRatio?: string;     // '1:1', '16:9', '9:16', '4:3', '3:4'
  negativePrompt?: string;  // O que evitar
  personGeneration?: string; // 'allow', 'block_some', 'block_all'
}
```

**Response:**
```typescript
{
  predictions: Array<{
    bytesBase64Encoded: string;  // Imagem em base64
    mimeType: string;             // 'image/png'
  }>;
}
```

#### 2. **Stripe API**

**Checkout Session:**
```typescript
stripe.checkout.sessions.create({
  mode: 'subscription' | 'payment',
  customer: stripeCustomerId,
  line_items: [{
    price: stripePriceId,
    quantity: 1,
  }],
  success_url: `${domain}/credits/success?session_id={CHECKOUT_SESSION_ID}`,
  cancel_url: `${domain}/credits/canceled`,
});
```

**Customer Portal:**
```typescript
stripe.billingPortal.sessions.create({
  customer: stripeCustomerId,
  return_url: `${domain}/settings`,
});
```

---

## 🎨 Frontend Architecture

### Component Hierarchy

```
App (Root)
├── AuthProvider (Context)
│   ├── Login / SignUp (não autenticado)
│   └── AppContent (autenticado)
│       ├── ToastProvider
│       ├── TrialEndedBanner (conditional)
│       ├── currentView = 'gallery'
│       │   └── GalleryConnected
│       │       ├── Gallery (presentation)
│       │       ├── UpgradeModal
│       │       ├── FirstProjectGuide
│       │       └── Projects list
│       ├── currentView = 'editor'
│       │   └── Editor
│       │       ├── Canvas
│       │       ├── Toolbar
│       │       ├── ImageUpload
│       │       ├── ProgressiveHints
│       │       └── Generated images
│       ├── currentView = 'settings'
│       │   └── Settings
│       │       ├── SettingsProfile
│       │       ├── SettingsBilling
│       │       ├── SettingsSecurity
│       │       └── SettingsAdmin (conditional)
│       ├── currentView = 'pricing'
│       │   └── Pricing
│       ├── currentView = 'welcome'
│       │   └── WelcomeScreen
│       ├── SoftPaywall (overlay)
│       ├── BuyCreditsModal
│       ├── PurchaseSuccessModal
│       └── FeatureTour
```

### State Management Strategy

**Global State (Context):**
- `AuthContext` - User authentication state
  - `user: User | null`
  - `loading: boolean`
  - `signIn()`, `signOut()`, etc.

**Component State (useState):**
- View routing (`currentView`)
- Modal states (`showModal`, `isOpen`)
- Form states (`formData`)
- UI states (`loading`, `error`)

**Server State (Firebase SDK):**
- User credits (real-time listener)
- Projects list (real-time listener)
- Credit transactions (queries)

**Custom Hooks:**
- `useAuth()` - Auth state + operations
- `useCredits()` - Credits balance + deduction
- `useProjects()` - Projects CRUD
- `useImageGeneration()` - Generate images with AI

### Routing Strategy

**Current:** Internal state-based routing
```typescript
type ViewType = 'welcome' | 'gallery' | 'editor' | 'settings' | 'pricing';
const [currentView, setCurrentView] = useState<ViewType>('gallery');
```

**Future (Recommended):** React Router v7
- SEO-friendly URLs
- Browser history
- Deep linking
- Lazy loading

---

## ⚡ Performance & Optimization

### Current Optimizations
- Vite for fast HMR and build
- Firebase SDK tree-shaking
- Component-level code splitting (to implement)
- Image optimization via Firebase Storage

### Recommended Improvements
1. **Lazy Loading**
   ```typescript
   const Editor = lazy(() => import('./components/Editor'));
   const Settings = lazy(() => import('./components/Settings'));
   ```

2. **React.memo for expensive components**
   ```typescript
   export default React.memo(Editor, (prev, next) => {
     return prev.projectId === next.projectId;
   });
   ```

3. **useMemo for computed values**
   ```typescript
   const filteredProjects = useMemo(() => {
     return projects.filter(p => p.userId === user.uid);
   }, [projects, user.uid]);
   ```

4. **Image optimization**
   - WebP format
   - Lazy loading with Intersection Observer
   - Thumbnails for gallery
   - Progressive JPEG

5. **Bundle optimization**
   - Analyze with `vite-bundle-visualizer`
   - Remove unused dependencies (já identificado no AUDIT.md)
   - Code splitting por rota

---

## 🧪 Testing Strategy

### Pirâmide de Testes (Recomendado)

```
       /\        E2E Tests (Playwright)
      /  \       - User flows críticos
     /____\      - Checkout flow
    /      \     Integration Tests (Vitest + Firebase Emulator)
   /        \    - Cloud Functions
  /__________\   - Firestore operations
 /            \  Unit Tests (Vitest)
/______________\ - Hooks, utils, services
```

### Testes Atuais
- `test-firebase.ts` - Manual Firebase connection test
- `test-gemini.ts` - Manual Gemini API test
- `functions/src/cron/__tests__/` - Unit tests para cron jobs

### Testes Recomendados

#### 1. Unit Tests (Vitest)
```typescript
// src/hooks/__tests__/useCredits.test.ts
describe('useCredits', () => {
  it('should deduct credits correctly', async () => {
    const { result } = renderHook(() => useCredits());
    await result.current.deductCredits(10, 'test');
    expect(result.current.balance).toBe(90);
  });
});
```

#### 2. Integration Tests (Cloud Functions)
```typescript
// functions/src/credits/__tests__/operations.test.ts
describe('Credit Operations', () => {
  it('should add credits to user', async () => {
    const result = await addCreditsToUser('userId', 50);
    expect(result.newBalance).toBe(50);
  });
});
```

#### 3. E2E Tests (Playwright)
```typescript
test('complete purchase flow', async ({ page }) => {
  await page.goto('/pricing');
  await page.click('text=Buy 150 Credits');
  // ... fill Stripe form
  await expect(page).toHaveURL(/success/);
});
```

---

## 🚀 Deployment & CI/CD

### Ambiente de Deploy

**Production:**
- Frontend: Firebase Hosting
- Backend: Cloud Functions (us-central1)
- Database: Firestore (multi-region)
- URL: `ktirio-ai-*.web.app`

**Staging:** (a configurar)
- Projeto Firebase separado
- Branch `develop`

### Deploy Manual

```bash
# 1. Build frontend
npm run build

# 2. Build functions
cd functions && npm run build

# 3. Deploy tudo
firebase deploy

# Deploy específico
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy --only firestore:rules
```

### CI/CD Recomendado (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Firebase
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      - run: cd functions && npm ci && npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          projectId: your-project-id
```

---

## 🛠️ Princípios de Design & Boas Práticas

### 1. Modularidade
- Cada feature é uma pasta independente
- Componentes reutilizáveis em `/ui`
- Services desacoplados

### 2. Testabilidade
- Funções puras sempre que possível
- Injeção de dependências
- Mocks para APIs externas
- Meta: 80%+ cobertura

### 3. Documentação
- Apenas documentação essencial
- README por feature complexa
- TSDoc em funções públicas
- Diagramas para fluxos complexos

### 4. Código Limpo
- Zero código morto (dead code)
- Sem comentários óbvios
- Naming descritivo
- Máximo 200 linhas por arquivo (guideline)

### 5. TypeScript First
- Tipos explícitos
- Evitar `any`
- Interfaces para contratos
- Generics quando apropriado

### 6. Performance First
- Lazy loading por padrão
- Memoization de cálculos
- Debounce em inputs
- Optimistic UI updates

### 7. Segurança
- Nunca confiar no frontend
- Validação dupla (client + server)
- Firestore rules restritivas
- Rate limiting em functions
- Sanitização de inputs

---

## 📈 Monitoramento & Observabilidade

### Ferramentas Atuais
- Firebase Console - Logs e métricas básicas
- Stripe Dashboard - Transações
- Google Cloud Console - Functions metrics

### Recomendações

#### 1. Application Performance Monitoring
- Firebase Performance Monitoring
- Sentry para error tracking
- LogRocket para session replay

#### 2. Logs Estruturados
```typescript
// Cloud Functions
logger.info('Credit deduction', {
  userId,
  amount,
  reason,
  balanceBefore,
  balanceAfter,
});
```

#### 3. Métricas de Negócio
- Conversão de trial → paid
- Churn rate
- Revenue per user (RPU)
- Credits usage patterns

#### 4. Alertas
- Spike de erros em functions
- Queda em conversão
- Pagamentos falhando
- API latency > threshold

---

## 🔮 Roadmap Técnico

### Curto Prazo (Q1 2025)
- [ ] Limpar projeto conforme AUDIT.md
- [ ] Adicionar testes unitários (Vitest)
- [ ] Configurar CI/CD (GitHub Actions)
- [ ] Implementar lazy loading
- [ ] Otimizar bundle size
- [ ] Adicionar error tracking (Sentry)

### Médio Prazo (Q2 2025)
- [ ] Migrar para React Router v7
- [ ] Adicionar testes E2E (Playwright)
- [ ] Implementar cache de imagens
- [ ] PWA com service workers
- [ ] Real-time collaboration (Firestore listeners)
- [ ] Admin dashboard completo

### Longo Prazo (Q3-Q4 2025)
- [ ] Multi-tenancy (empresas)
- [ ] API pública (REST ou GraphQL)
- [ ] Webhooks para integrações
- [ ] Mobile app (React Native)
- [ ] Internacionalização (i18n)
- [ ] A/B testing framework

---

## 📚 Referências & Recursos

### Documentação Oficial
- [Firebase Docs](https://firebase.google.com/docs)
- [Stripe Docs](https://stripe.com/docs)
- [Google Gemini AI](https://ai.google.dev/docs)
- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)

### Guias Internos
- [AUDIT.md](AUDIT.md) - Auditoria completa do projeto
- [docs/setup/](docs/setup/) - Guias de configuração
- [docs/guides/](docs/guides/) - Guias de integração
- [docs/etapas/](docs/etapas/) - Histórico de desenvolvimento

### Tools & Utilities
- [Firebase CLI](https://firebase.google.com/docs/cli)
- [Stripe CLI](https://stripe.com/docs/stripe-cli)
- [Vitest](https://vitest.dev)
- [Playwright](https://playwright.dev)

---

**Última Atualização:** 12 de Outubro de 2025
**Mantido por:** Time Ktírio AI
**Status:** ✅ Documentação completa e atualizada
