# Getting Started

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| .NET SDK | 8.0+ | Backend API |
| Node.js | 20+ | Frontend apps, shared packages |
| npm | 10+ | Package management (bundled with Node.js) |
| SQL Server | 2019+ | Database (LocalDB, Docker, or remote) |

---

## Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/Fr-McLaughlin-Hospital.git
cd Fr-McLaughlin-Hospital
```

### 2. Install Frontend Dependencies

```bash
npm install
```

This installs node_modules for all workspaces: `web`, `portal`, `admin`, and all shared packages.

### 3. Restore & Build the .NET Backend

```bash
cd apps/api
dotnet restore
dotnet build
```

### 4. Configure the Database

Update the connection string in `apps/api/src/FMH.API/appsettings.Development.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=FMH_Dev;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

> **Note**: The database and all tables are created automatically on startup by the `DatabaseSeeder`. No manual SQL scripts or EF Core migrations are needed.

### 5. Configure JWT Settings

In `apps/api/src/FMH.API/appsettings.Development.json`:

```json
{
  "JwtSettings": {
    "Secret": "YourSuperSecretKeyAtLeast32CharactersLong!",
    "Issuer": "FMH.API",
    "Audience": "FMH.Client",
    "AccessTokenExpirationMinutes": 60,
    "RefreshTokenExpirationDays": 7
  }
}
```

> **Important**: Change the `Secret` to a strong, unique value and never commit it to source control; use user-secrets or environment variables in production.

---

## Running the Apps

### Backend API (Port 5000/5001)

```bash
cd apps/api/src/FMH.API
dotnet run
```

On first run, the `DatabaseSeeder` automatically:
1. Creates the database if it doesn't exist
2. Creates all Identity tables (Users, Roles, UserRoles, etc.)
3. Creates the ContactMessages table
4. Seeds default roles (SuperAdmin, Admin, Doctor, Nurse, Staff, Patient)
5. Seeds a default admin user (email: `admin@fmh.com`, password: `Admin@123456`)

### Frontend Apps

From the **repository root**:

```bash
# Public website (port 3000)
npm run dev:web

# Patient portal (port 3001)
npm run dev:portal

# Admin dashboard (port 3002)
npm run dev:admin

# All frontend apps simultaneously
npm run dev
```

---

## Project Scripts

| Command | Scope | Description |
|---------|-------|-------------|
| `npm install` | Root | Install all workspace dependencies |
| `npm run dev` | Root | Start all frontend apps in development |
| `npm run build` | Root | Build all frontend apps for production |
| `npm run lint` | Root | Lint all frontend workspaces |
| `dotnet build` | `apps/api/` | Build the backend solution |
| `dotnet run` | `apps/api/src/FMH.API` | Run the API server |

---

## Default Credentials

| Email | Password | Roles |
|-------|----------|-------|
| `admin@fmh.com` | `Admin@123456` | SuperAdmin, Admin |

> Change the default admin password immediately after first login.

---

## SQL Migrations

SQL scripts are located in `apps/api/src/FMH.Infrastructure/Persistence/Migrations/`:

```
Migrations/
├── tables/
│   ├── 001_identity_tables.sql     # All Identity tables + indexes
│   └── 002_contact_messages.sql    # ContactMessages table + indexes
└── seed/
    └── 001_seed_roles.sql          # Default role seeding
```

All scripts are **idempotent** (safe to run multiple times). Indexes are included inline within table scripts.

The `DatabaseSeeder` runs these table creation scripts automatically at startup. For manual changes, you can run the SQL scripts directly against SQL Server.

---

## Troubleshooting

### Backend won't start
- Verify SQL Server is running and accessible
- Check the connection string in `appsettings.Development.json`
- Ensure .NET 8 SDK is installed: `dotnet --version`

### Frontend build errors
- Ensure Node 20+ is installed: `node --version`
- Run `npm install` from the repository root
- Delete `node_modules` and `npm install` again if packages are stale

### Login fails
- Verify the `DatabaseSeeder` ran successfully (check console output at startup)
- Confirm the JWT `Secret` is at least 32 characters
- Use the default credentials: `admin@fmh.com` / `Admin@123456`

### SQL connection errors
- For LocalDB: `Server=(localdb)\\MSSQLLocalDB;...`
- For SQL Server Express: `Server=localhost\\SQLEXPRESS;...`
- Ensure `TrustServerCertificate=True` is in the connection string for local development
