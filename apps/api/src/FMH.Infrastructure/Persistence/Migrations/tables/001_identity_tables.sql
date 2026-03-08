-- =====================================================================
-- Fr. McLaughlin Hospital — Identity Tables
-- All ASP.NET Identity-compatible tables with custom extensions.
-- Indexes and optimizations are included within the table definition.
-- Idempotent — safe to re-run.
-- =====================================================================

-- ── AspNetRoles ──────────────────────────────────────────────────────
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetRoles')
BEGIN
    CREATE TABLE AspNetRoles (
        Id            NVARCHAR(450)  NOT NULL PRIMARY KEY,
        Name          NVARCHAR(256)  NULL,
        NormalizedName NVARCHAR(256) NULL,
        ConcurrencyStamp NVARCHAR(MAX) NULL
    );

    CREATE UNIQUE NONCLUSTERED INDEX IX_AspNetRoles_NormalizedName
        ON AspNetRoles (NormalizedName)
        WHERE NormalizedName IS NOT NULL;
END
GO

-- ── AspNetUsers ──────────────────────────────────────────────────────
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUsers')
BEGIN
    CREATE TABLE AspNetUsers (
        Id                   NVARCHAR(450)   NOT NULL PRIMARY KEY,
        UserName             NVARCHAR(256)   NULL,
        NormalizedUserName   NVARCHAR(256)   NULL,
        Email                NVARCHAR(256)   NULL,
        NormalizedEmail      NVARCHAR(256)   NULL,
        EmailConfirmed       BIT             NOT NULL DEFAULT 0,
        PasswordHash         NVARCHAR(MAX)   NULL,
        SecurityStamp        NVARCHAR(MAX)   NULL,
        ConcurrencyStamp     NVARCHAR(MAX)   NULL,
        PhoneNumber          NVARCHAR(MAX)   NULL,
        PhoneNumberConfirmed BIT             NOT NULL DEFAULT 0,
        TwoFactorEnabled     BIT             NOT NULL DEFAULT 0,
        LockoutEnd           DATETIMEOFFSET  NULL,
        LockoutEnabled       BIT             NOT NULL DEFAULT 1,
        AccessFailedCount    INT             NOT NULL DEFAULT 0,
        -- Custom extensions
        FirstName            NVARCHAR(100)   NOT NULL DEFAULT '',
        LastName             NVARCHAR(100)   NOT NULL DEFAULT '',
        IsActive             BIT             NOT NULL DEFAULT 1,
        -- Audit columns
        CreatedAt            DATETIME2       NOT NULL DEFAULT GETUTCDATE(),
        CreatedBy            NVARCHAR(450)   NULL,
        UpdatedAt            DATETIME2       NULL,
        UpdatedBy            NVARCHAR(450)   NULL,
        IsDeleted            BIT             NOT NULL DEFAULT 0,
        DeletedBy            NVARCHAR(450)   NULL
    );

    -- Uniqueness indexes
    CREATE UNIQUE NONCLUSTERED INDEX IX_AspNetUsers_NormalizedEmail
        ON AspNetUsers (NormalizedEmail) WHERE NormalizedEmail IS NOT NULL;

    CREATE UNIQUE NONCLUSTERED INDEX IX_AspNetUsers_NormalizedUserName
        ON AspNetUsers (NormalizedUserName) WHERE NormalizedUserName IS NOT NULL;

    -- Performance indexes
    CREATE NONCLUSTERED INDEX IX_AspNetUsers_IsActive
        ON AspNetUsers (IsActive) INCLUDE (FirstName, LastName, Email);

    CREATE NONCLUSTERED INDEX IX_AspNetUsers_CreatedAt
        ON AspNetUsers (CreatedAt DESC);

    CREATE NONCLUSTERED INDEX IX_AspNetUsers_FullName
        ON AspNetUsers (FirstName, LastName);
END
GO

-- ── AspNetUserRoles ──────────────────────────────────────────────────
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUserRoles')
BEGIN
    CREATE TABLE AspNetUserRoles (
        UserId NVARCHAR(450) NOT NULL,
        RoleId NVARCHAR(450) NOT NULL,
        CONSTRAINT PK_AspNetUserRoles PRIMARY KEY (UserId, RoleId),
        CONSTRAINT FK_AspNetUserRoles_Users FOREIGN KEY (UserId) REFERENCES AspNetUsers(Id) ON DELETE CASCADE,
        CONSTRAINT FK_AspNetUserRoles_Roles FOREIGN KEY (RoleId) REFERENCES AspNetRoles(Id) ON DELETE CASCADE
    );
END
GO

-- ── AspNetUserClaims ─────────────────────────────────────────────────
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUserClaims')
BEGIN
    CREATE TABLE AspNetUserClaims (
        Id         INT            IDENTITY(1,1) NOT NULL PRIMARY KEY,
        UserId     NVARCHAR(450)  NOT NULL,
        ClaimType  NVARCHAR(MAX)  NULL,
        ClaimValue NVARCHAR(MAX)  NULL,
        CONSTRAINT FK_AspNetUserClaims_Users FOREIGN KEY (UserId) REFERENCES AspNetUsers(Id) ON DELETE CASCADE
    );

    CREATE NONCLUSTERED INDEX IX_AspNetUserClaims_UserId ON AspNetUserClaims (UserId);
END
GO

-- ── AspNetUserLogins ─────────────────────────────────────────────────
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUserLogins')
BEGIN
    CREATE TABLE AspNetUserLogins (
        LoginProvider       NVARCHAR(128) NOT NULL,
        ProviderKey          NVARCHAR(128) NOT NULL,
        ProviderDisplayName NVARCHAR(MAX) NULL,
        UserId              NVARCHAR(450) NOT NULL,
        CONSTRAINT PK_AspNetUserLogins PRIMARY KEY (LoginProvider, ProviderKey),
        CONSTRAINT FK_AspNetUserLogins_Users FOREIGN KEY (UserId) REFERENCES AspNetUsers(Id) ON DELETE CASCADE
    );

    CREATE NONCLUSTERED INDEX IX_AspNetUserLogins_UserId ON AspNetUserLogins (UserId);
END
GO

-- ── AspNetUserTokens ─────────────────────────────────────────────────
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUserTokens')
BEGIN
    CREATE TABLE AspNetUserTokens (
        UserId        NVARCHAR(450) NOT NULL,
        LoginProvider NVARCHAR(128) NOT NULL,
        Name          NVARCHAR(128) NOT NULL,
        Value         NVARCHAR(MAX) NULL,
        CONSTRAINT PK_AspNetUserTokens PRIMARY KEY (UserId, LoginProvider, Name),
        CONSTRAINT FK_AspNetUserTokens_Users FOREIGN KEY (UserId) REFERENCES AspNetUsers(Id) ON DELETE CASCADE
    );
END
GO

-- ── AspNetRoleClaims ─────────────────────────────────────────────────
IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetRoleClaims')
BEGIN
    CREATE TABLE AspNetRoleClaims (
        Id         INT            IDENTITY(1,1) NOT NULL PRIMARY KEY,
        RoleId     NVARCHAR(450)  NOT NULL,
        ClaimType  NVARCHAR(MAX)  NULL,
        ClaimValue NVARCHAR(MAX)  NULL,
        CONSTRAINT FK_AspNetRoleClaims_Roles FOREIGN KEY (RoleId) REFERENCES AspNetRoles(Id) ON DELETE CASCADE
    );

    CREATE NONCLUSTERED INDEX IX_AspNetRoleClaims_RoleId ON AspNetRoleClaims (RoleId);
END
GO
