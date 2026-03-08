using Dapper;
using FMH.Application.Common.Interfaces;
using FMH.Domain.Enums;
using FMH.Domain.Persistence;
using FMH.Infrastructure.Identity;
using Cols = FMH.Infrastructure.Identity.ApplicationUser.Columns;
using RoleCols = FMH.Infrastructure.Identity.ApplicationUser.RoleColumns;
using UserRoleCols = FMH.Infrastructure.Identity.ApplicationUser.UserRoleColumns;

namespace FMH.API.Seed;

/// <summary>
/// Seeds the database with initial Identity tables, roles, and a super-admin user on startup.
/// Uses raw Dapper — no EF Core dependency.
/// </summary>
public static class DatabaseSeeder
{
    public static async Task SeedAsync(IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var services = scope.ServiceProvider;
        var logger = services.GetRequiredService<ILogger<Program>>();
        var connectionFactory = services.GetRequiredService<IDbConnectionFactory>();

        try
        {
            using var connection = connectionFactory.CreateConnection();

            // ── Ensure Identity tables exist ──────────────────────────
            await EnsureIdentityTablesAsync(connection, logger);

            // ── Seed roles ────────────────────────────────────────────
            string[] roles = { AppRoles.SuperAdmin, AppRoles.Admin, AppRoles.Doctor,
                               AppRoles.Nurse, AppRoles.Staff, AppRoles.Patient };

            foreach (var role in roles)
            {
                var exists = await connection.ExecuteScalarAsync<int>(
                    $"SELECT COUNT(1) FROM {TableRegistry.Roles} WHERE {RoleCols.NormalizedName} = @NormalizedName",
                    new { NormalizedName = role.ToUpperInvariant() });

                if (exists == 0)
                {
                    await connection.ExecuteAsync(
                        $@"INSERT INTO {TableRegistry.Roles} ({RoleCols.Id}, {RoleCols.Name}, {RoleCols.NormalizedName}, {RoleCols.ConcurrencyStamp})
                           VALUES (@Id, @Name, @NormalizedName, @ConcurrencyStamp)",
                        new { Id = Guid.NewGuid().ToString(), Name = role, NormalizedName = role.ToUpperInvariant(), ConcurrencyStamp = Guid.NewGuid().ToString() });

                    logger.LogInformation("Created role: {Role}", role);
                }
            }

            // ── Seed super-admin user ────────────────────────────────
            const string adminEmail = "admin@fmh.org";
            var adminExists = await connection.ExecuteScalarAsync<int>(
                $"SELECT COUNT(1) FROM {TableRegistry.Users} WHERE {Cols.NormalizedEmail} = @NormalizedEmail",
                new { NormalizedEmail = adminEmail.ToUpperInvariant() });

            if (adminExists == 0)
            {
                var userId = Guid.NewGuid().ToString();

                await connection.ExecuteAsync($@"
                    INSERT INTO {TableRegistry.Users} (
                        {Cols.Id}, {Cols.UserName}, {Cols.NormalizedUserName},
                        {Cols.Email}, {Cols.NormalizedEmail}, {Cols.EmailConfirmed},
                        {Cols.PasswordHash}, {Cols.SecurityStamp}, {Cols.ConcurrencyStamp},
                        {Cols.PhoneNumberConfirmed}, {Cols.TwoFactorEnabled},
                        {Cols.LockoutEnabled}, {Cols.AccessFailedCount},
                        {Cols.FirstName}, {Cols.LastName}, {Cols.IsActive}, {Cols.CreatedAt}
                    ) VALUES (
                        @Id, @UserName, @NormalizedUserName,
                        @Email, @NormalizedEmail, 1,
                        @PasswordHash, @SecurityStamp, @ConcurrencyStamp,
                        0, 0, 1, 0,
                        @FirstName, @LastName, 1, @CreatedAt
                    )",
                    new
                    {
                        Id = userId,
                        UserName = adminEmail,
                        NormalizedUserName = adminEmail.ToUpperInvariant(),
                        Email = adminEmail,
                        NormalizedEmail = adminEmail.ToUpperInvariant(),
                        PasswordHash = PasswordHasher.HashPassword("Admin@123!"),
                        SecurityStamp = Guid.NewGuid().ToString(),
                        ConcurrencyStamp = Guid.NewGuid().ToString(),
                        FirstName = "System",
                        LastName = "Administrator",
                        CreatedAt = DateTime.UtcNow
                    });

                // Assign SuperAdmin role
                var roleId = await connection.QueryFirstOrDefaultAsync<string>(
                    $"SELECT {RoleCols.Id} FROM {TableRegistry.Roles} WHERE {RoleCols.NormalizedName} = @NormalizedName",
                    new { NormalizedName = AppRoles.SuperAdmin.ToUpperInvariant() });

                if (roleId != null)
                {
                    await connection.ExecuteAsync(
                        $"INSERT INTO {TableRegistry.UserRoles} ({UserRoleCols.UserId}, {UserRoleCols.RoleId}) VALUES (@UserId, @RoleId)",
                        new { UserId = userId, RoleId = roleId });
                }

                logger.LogInformation("Seeded super-admin user: {Email}", adminEmail);
            }

            // ── Ensure ContactMessages table exists ──────────────────
            await EnsureContactMessagesTableAsync(connection, logger);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "An error occurred while seeding the database.");
        }
    }

    /// <summary>
    /// Creates all ASP.NET Identity-compatible tables using raw SQL (no EF Core migrations).
    /// Idempotent — safe to run on every startup.
    /// </summary>
    private static async Task EnsureIdentityTablesAsync(System.Data.IDbConnection connection, ILogger logger)
    {
        const string sql = @"
            -- AspNetRoles
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetRoles')
            CREATE TABLE AspNetRoles (
                Id NVARCHAR(450) NOT NULL PRIMARY KEY,
                Name NVARCHAR(256) NULL,
                NormalizedName NVARCHAR(256) NULL,
                ConcurrencyStamp NVARCHAR(MAX) NULL
            );

            -- AspNetUsers
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUsers')
            CREATE TABLE AspNetUsers (
                Id NVARCHAR(450) NOT NULL PRIMARY KEY,
                UserName NVARCHAR(256) NULL,
                NormalizedUserName NVARCHAR(256) NULL,
                Email NVARCHAR(256) NULL,
                NormalizedEmail NVARCHAR(256) NULL,
                EmailConfirmed BIT NOT NULL DEFAULT 0,
                PasswordHash NVARCHAR(MAX) NULL,
                SecurityStamp NVARCHAR(MAX) NULL,
                ConcurrencyStamp NVARCHAR(MAX) NULL,
                PhoneNumber NVARCHAR(MAX) NULL,
                PhoneNumberConfirmed BIT NOT NULL DEFAULT 0,
                TwoFactorEnabled BIT NOT NULL DEFAULT 0,
                LockoutEnd DATETIMEOFFSET NULL,
                LockoutEnabled BIT NOT NULL DEFAULT 1,
                AccessFailedCount INT NOT NULL DEFAULT 0,
                FirstName NVARCHAR(100) NOT NULL DEFAULT '',
                LastName NVARCHAR(100) NOT NULL DEFAULT '',
                IsActive BIT NOT NULL DEFAULT 1,
                CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
                CreatedBy NVARCHAR(450) NULL,
                UpdatedAt DATETIME2 NULL,
                UpdatedBy NVARCHAR(450) NULL,
                IsDeleted BIT NOT NULL DEFAULT 0,
                DeletedBy NVARCHAR(450) NULL
            );

            -- AspNetUserRoles
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUserRoles')
            CREATE TABLE AspNetUserRoles (
                UserId NVARCHAR(450) NOT NULL,
                RoleId NVARCHAR(450) NOT NULL,
                CONSTRAINT PK_AspNetUserRoles PRIMARY KEY (UserId, RoleId),
                CONSTRAINT FK_AspNetUserRoles_Users FOREIGN KEY (UserId) REFERENCES AspNetUsers(Id) ON DELETE CASCADE,
                CONSTRAINT FK_AspNetUserRoles_Roles FOREIGN KEY (RoleId) REFERENCES AspNetRoles(Id) ON DELETE CASCADE
            );

            -- AspNetUserClaims
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUserClaims')
            CREATE TABLE AspNetUserClaims (
                Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
                UserId NVARCHAR(450) NOT NULL,
                ClaimType NVARCHAR(MAX) NULL,
                ClaimValue NVARCHAR(MAX) NULL,
                CONSTRAINT FK_AspNetUserClaims_Users FOREIGN KEY (UserId) REFERENCES AspNetUsers(Id) ON DELETE CASCADE
            );

            -- AspNetUserLogins
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUserLogins')
            CREATE TABLE AspNetUserLogins (
                LoginProvider NVARCHAR(128) NOT NULL,
                ProviderKey NVARCHAR(128) NOT NULL,
                ProviderDisplayName NVARCHAR(MAX) NULL,
                UserId NVARCHAR(450) NOT NULL,
                CONSTRAINT PK_AspNetUserLogins PRIMARY KEY (LoginProvider, ProviderKey),
                CONSTRAINT FK_AspNetUserLogins_Users FOREIGN KEY (UserId) REFERENCES AspNetUsers(Id) ON DELETE CASCADE
            );

            -- AspNetUserTokens
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetUserTokens')
            CREATE TABLE AspNetUserTokens (
                UserId NVARCHAR(450) NOT NULL,
                LoginProvider NVARCHAR(128) NOT NULL,
                Name NVARCHAR(128) NOT NULL,
                Value NVARCHAR(MAX) NULL,
                CONSTRAINT PK_AspNetUserTokens PRIMARY KEY (UserId, LoginProvider, Name),
                CONSTRAINT FK_AspNetUserTokens_Users FOREIGN KEY (UserId) REFERENCES AspNetUsers(Id) ON DELETE CASCADE
            );

            -- AspNetRoleClaims
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'AspNetRoleClaims')
            CREATE TABLE AspNetRoleClaims (
                Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
                RoleId NVARCHAR(450) NOT NULL,
                ClaimType NVARCHAR(MAX) NULL,
                ClaimValue NVARCHAR(MAX) NULL,
                CONSTRAINT FK_AspNetRoleClaims_Roles FOREIGN KEY (RoleId) REFERENCES AspNetRoles(Id) ON DELETE CASCADE
            );

            -- Indexes for performance
            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_AspNetUsers_NormalizedEmail')
                CREATE UNIQUE NONCLUSTERED INDEX IX_AspNetUsers_NormalizedEmail ON AspNetUsers (NormalizedEmail) WHERE NormalizedEmail IS NOT NULL;

            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_AspNetUsers_NormalizedUserName')
                CREATE UNIQUE NONCLUSTERED INDEX IX_AspNetUsers_NormalizedUserName ON AspNetUsers (NormalizedUserName) WHERE NormalizedUserName IS NOT NULL;

            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_AspNetUsers_IsActive')
                CREATE NONCLUSTERED INDEX IX_AspNetUsers_IsActive ON AspNetUsers (IsActive) INCLUDE (FirstName, LastName, Email);

            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_AspNetUsers_CreatedAt')
                CREATE NONCLUSTERED INDEX IX_AspNetUsers_CreatedAt ON AspNetUsers (CreatedAt DESC);

            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_AspNetUsers_FullName')
                CREATE NONCLUSTERED INDEX IX_AspNetUsers_FullName ON AspNetUsers (FirstName, LastName);

            IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_AspNetRoles_NormalizedName')
                CREATE UNIQUE NONCLUSTERED INDEX IX_AspNetRoles_NormalizedName ON AspNetRoles (NormalizedName) WHERE NormalizedName IS NOT NULL;
        ";

        await connection.ExecuteAsync(sql);
        logger.LogInformation("Identity tables verified/created successfully.");
    }

    /// <summary>
    /// Creates the ContactMessages table. Idempotent.
    /// </summary>
    private static async Task EnsureContactMessagesTableAsync(System.Data.IDbConnection connection, ILogger logger)
    {
        const string sql = @"
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'ContactMessages')
            BEGIN
                CREATE TABLE ContactMessages (
                    Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWSEQUENTIALID(),
                    FirstName NVARCHAR(100) NOT NULL,
                    LastName NVARCHAR(100) NOT NULL,
                    Email NVARCHAR(256) NOT NULL,
                    Phone NVARCHAR(20) NULL,
                    Subject NVARCHAR(200) NOT NULL,
                    Body NVARCHAR(4000) NOT NULL,
                    Status INT NOT NULL DEFAULT 0,
                    ResolvedBy NVARCHAR(450) NULL,
                    ResolvedAt DATETIME2 NULL,
                    ResolutionNotes NVARCHAR(2000) NULL,
                    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
                    CreatedBy NVARCHAR(450) NULL,
                    UpdatedAt DATETIME2 NULL,
                    UpdatedBy NVARCHAR(450) NULL,
                    IsDeleted BIT NOT NULL DEFAULT 0,
                    DeletedBy NVARCHAR(450) NULL
                );

                CREATE NONCLUSTERED INDEX IX_ContactMessages_Status ON ContactMessages (Status) INCLUDE (CreatedAt, Subject, Email);
                CREATE NONCLUSTERED INDEX IX_ContactMessages_CreatedAt ON ContactMessages (CreatedAt DESC);
                CREATE NONCLUSTERED INDEX IX_ContactMessages_Email ON ContactMessages (Email);
            END;
        ";

        await connection.ExecuteAsync(sql);
        logger.LogInformation("ContactMessages table verified/created successfully.");
    }
}
