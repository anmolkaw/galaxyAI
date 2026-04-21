# NextFlow

Pixel-accurate Krea.ai-style workflow builder assignment implementation with:

- Next.js App Router + TypeScript
- Tailwind CSS + shadcn/ui
- Clerk authentication
- PostgreSQL (Neon) + Prisma
- Zustand + Zod
- React Flow

## Phase 1 Status

- Project bootstrap complete
- Strict TypeScript + linting configured
- Clerk auth scaffolding with protected `/workflow` routes
- Prisma schema and client wiring added
- Environment validation + `.env.example` added

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Fill in Clerk and Neon/PostgreSQL credentials inside `.env.local`.

4. Generate Prisma client:

```bash
npm run db:generate
```

5. Start development server:

```bash
npm run dev
```

Open `http://localhost:3000`.
