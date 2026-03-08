# Fr. McLaughlin Hospital (FMH)

> Full-stack hospital management system — Next.js 14 + .NET 8 + SQL Server + Dapper. Clean Architecture, CQRS, DDD, BCrypt Identity, zero EF Core.

## Quick Start

```bash
# Prerequisites: Node.js 20+, .NET 8 SDK, SQL Server

# Frontend
npm install
npm run dev

# Backend (database + tables created automatically on first run)
cd apps/api/src/FMH.API
dotnet run
```

See [docs/getting-started.md](docs/getting-started.md) for detailed setup instructions.

## Architecture

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Web App** | Next.js 14 (App Router) | Public website (:3000) |
| **Patient Portal** | Next.js 14 (App Router) | Patient dashboard (:3001) |
| **Admin Dashboard** | Next.js 14 (App Router) | Admin interface (:3002) |
| **API** | .NET 8 (Clean Architecture) | RESTful backend with CQRS + MediatR |
| **Database** | SQL Server + Dapper | All data access — no EF Core |
| **Auth** | Custom Identity + BCrypt + JWT | Production-grade authentication |

## Monorepo Structure

```
├── apps/
│   ├── api/       → .NET 8 API (Clean Architecture + DDD)
│   ├── web/       → Public website (:3000)
│   ├── portal/    → Patient portal (:3001)
│   └── admin/     → Admin dashboard (:3002)
├── packages/
│   ├── ui/            → Shared React component library
│   ├── types/         → Shared TypeScript types
│   ├── utils/         → Date, string, URL, validation utilities
│   ├── config/        → Design tokens, navigation, constants
│   ├── api-client/    → HTTP client + service wrappers
│   ├── testing/       → Test render helpers + mock factories
│   ├── tsconfig/      → Shared TypeScript configurations
│   └── eslint-config/ → Shared ESLint configurations
└── docs/              → Architecture & setup documentation
```

## Key Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all frontend dependencies |
| `npm run dev` | Start all frontend apps |
| `npm run build` | Build all packages & apps |
| `npm run lint` | Lint all workspaces |
| `dotnet run --project apps/api/src/FMH.API` | Start the API |
| `dotnet build apps/api/FMH.sln` | Build the backend |

## Default Credentials

| Email | Password | Roles |
|-------|----------|-------|
| `admin@fmh.com` | `Admin@123456` | SuperAdmin, Admin |

> **Warning**: Change default credentials before deploying to production.

## Documentation

- [Architecture Overview](docs/architecture.md) — system design, DDD patterns, security, API endpoints
- [Getting Started Guide](docs/getting-started.md) — prerequisites, setup, running, troubleshooting

## License

Private — All rights reserved.
