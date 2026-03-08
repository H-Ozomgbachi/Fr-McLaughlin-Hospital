# Fr. McLaughlin Hospital — System Architecture

## Overview

A full-stack hospital management system built as a monorepo with:

- **Backend**: .NET 8 Web API (Clean Architecture + CQRS with MediatR + Dapper)
- **Frontend**: Three Next.js 14 applications (public website, patient portal, admin dashboard)
- **Shared Packages**: Reusable TypeScript libraries for UI, types, utilities, and configuration

---

## Monorepo Structure

```
Fr-McLaughlin-Hospital/
├── apps/
│   ├── api/                    # .NET 8 Backend (Clean Architecture)
│   │   ├── FMH.sln
│   │   └── src/
│   │       ├── FMH.Domain/         # Core domain (entities, value objects, enums, repository contracts)
│   │       ├── FMH.Application/    # Business logic (CQRS handlers, validators, DTOs)
│   │       ├── FMH.Infrastructure/ # Data access (Dapper repos, Identity, JWT, SQL migrations)
│   │       └── FMH.API/            # Presentation (controllers, middleware, seeding)
│   ├── web/                    # Public website       (:3000)
│   ├── portal/                 # Patient portal        (:3001)
│   └── admin/                  # Admin dashboard       (:3002)
├── packages/
│   ├── ui/                     # Shared React component library
│   ├── types/                  # Shared TypeScript type definitions
│   ├── config/                 # Shared constants, navigation, design tokens
│   ├── api-client/             # HTTP client + service wrappers
│   ├── utils/                  # Date, string, URL, validation utilities
│   ├── testing/                # Test render helpers and mock factories
│   ├── eslint-config/          # Shared ESLint configurations
│   └── tsconfig/               # Shared TypeScript configurations
├── docs/                       # Project documentation
├── package.json                # Root monorepo config (npm workspaces)
└── turbo.json                  # Turborepo pipeline definitions
```

---

## Backend Architecture (Clean Architecture)

```
┌──────────────────────────────────────────────────────────┐
│  FMH.API (Presentation Layer)                            │
│  Controllers → MediatR → Handlers                       │
│  Middleware (GlobalExceptionHandler)                     │
│  Seed (DatabaseSeeder — creates tables + seeds data)     │
├────────────────────────┬─────────────────────────────────┤
│  FMH.Application       │  FMH.Infrastructure             │
│  (Business Logic)      │  (Data Access & External)       │
│                        │                                 │
│  Features/             │  Identity/                      │
│    Auth/               │    IdentityService (Dapper)     │
│    Users/              │    PasswordHasher (BCrypt)      │
│    ContactMessages/    │    TokenService (JWT)           │
│                        │    ApplicationUser              │
│  Common/               │                                 │
│    Interfaces/         │  Persistence/                   │
│    Behaviors/          │    SqlConnectionFactory         │
│    Models/             │    Repositories/                │
│                        │      UserRepository             │
│                        │      ContactMessageRepository   │
│                        │    Migrations/                  │
│                        │      tables/   (DDL + indexes)  │
│                        │      seed/     (reference data) │
│                        │                                 │
│                        │  Services/                      │
│                        │    CurrentUserService           │
├────────────────────────┴─────────────────────────────────┤
│  FMH.Domain (Core — Zero Dependencies)                   │
│  Entities, Value Objects, Enums, Exceptions              │
│  Repository Contracts (IRepository, IContactMessageRepo) │
│  Persistence (TableRegistry, ColumnDefinitions)          │
└──────────────────────────────────────────────────────────┘
```

### Dependency Rule

```
Domain ← Application ← Infrastructure ← API
(no dependency)   (Domain only)  (Domain + App)    (all)
```

### Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| **No EF Core** | All data access uses Dapper for full SQL control and performance. No ORM overhead. |
| **BCrypt password hashing** | Production-grade hashing with automatic salting and configurable work factor (12). |
| **Custom Identity** | Replaces ASP.NET Core Identity's `UserManager`/`RoleManager` with Dapper-based `IdentityService`. Same table structure, full control. |
| **TableRegistry + ColumnDefinitions** | All SQL references use strongly-typed constants — no raw string table/column names anywhere in repositories. |
| **Repository interfaces in Domain** | Domain entity repositories (`IContactMessageRepository`) live in `FMH.Domain.Repositories` per DDD. User repository lives in `Application.Common.Interfaces` because it operates on DTOs (Identity concern, not a domain entity). |
| **MediatR CQRS** | Commands and queries separated with handlers, FluentValidation pipeline behavior. |
| **SQL Migrations** | Hand-written, idempotent SQL scripts under `tables/` and `seed/`. Indexes included within table scripts. |
| **Account lockout** | 5 failed attempts → 15 minute lockout. Configurable in `IdentityService`. |
| **JWT + Refresh tokens** | HMAC-SHA256 signed JWTs with configurable expiry. Refresh token generated via `RandomNumberGenerator`. |

---

## DDD Patterns (ContactMessage Entity)

The `ContactMessage` entity demonstrates full DDD implementation:

- **Rich Domain Entity** — Factory method `Create()` enforces all creation invariants
- **Value Objects** — `FullName`, `Email`, `PhoneNumber` with structural equality
- **Domain Events** — `ContactMessageCreatedEvent`, `ContactMessageStatusChangedEvent`
- **Lifecycle Methods** — `Acknowledge()`, `Resolve()`, `Archive()` with state transition guards
- **Repository Contract** — `IContactMessageRepository` defined in Domain layer, implemented in Infrastructure

---

## API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/login` | Public | Authenticate and get JWT tokens |
| GET | `/api/auth/me` | Bearer | Get current user profile |
| GET | `/api/users` | Admin+ | List users (paginated) |
| GET | `/api/users/{id}` | Admin+ | Get user by ID |
| POST | `/api/users` | Admin+ | Create user |
| PUT | `/api/users/{id}` | Admin+ | Update user |
| DELETE | `/api/users/{id}` | SuperAdmin | Delete user |
| POST | `/api/contact-messages` | Public | Submit contact message |
| GET | `/api/contact-messages` | Admin+ | List messages (paginated, filterable) |
| GET | `/api/contact-messages/{id}` | Admin+ | Get message by ID |
| PUT | `/api/contact-messages/{id}/resolve` | Admin+ | Resolve a message |
| GET | `/health` | Public | Health check |

---

## Frontend Apps

| App | Port | Purpose | Auth |
|-----|------|---------|------|
| `web` | 3000 | Public hospital website (services, about, contact) | None |
| `portal` | 3001 | Patient portal (appointments, records, profile) | JWT (Patient role) |
| `admin` | 3002 | Admin dashboard (user mgmt, message mgmt, stats) | JWT (Admin/SuperAdmin) |

---

## Security

- **Password hashing**: BCrypt with work factor 12 (~250ms per hash)
- **Account lockout**: 5 failed attempts → 15 minute lockout
- **JWT**: HMAC-SHA256 signed, configurable expiry, zero clock skew
- **SQL injection prevention**: Parameterized queries everywhere + sort column whitelisting
- **CORS**: Restricted to known frontend origins (localhost:3000-3002)
- **Role-based authorization**: SuperAdmin, Admin, Doctor, Nurse, Staff, Patient
- **Global exception handling**: Consistent error responses, no stack trace leakage in production
