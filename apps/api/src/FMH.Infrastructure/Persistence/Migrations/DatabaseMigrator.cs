using System.Data;
using System.Reflection;
using Dapper;
using FMH.Application.Common.Interfaces;
using FMH.Infrastructure.Identity;
using Microsoft.Extensions.Logging;

namespace FMH.Infrastructure.Persistence.Migrations;

/// <summary>
/// Applies SQL migration scripts and seeds on application startup.
/// Reads .sql files from embedded resources, tracks applied migrations in a
/// __MigrationHistory table, and only executes new/unapplied scripts.
/// Safe to run on every startup — fully idempotent.
/// </summary>
public sealed class DatabaseMigrator
{
    private const string MigrationHistoryTable = "__MigrationHistory";

    private readonly IDbConnectionFactory _connectionFactory;
    private readonly ILogger<DatabaseMigrator> _logger;

    public DatabaseMigrator(
        IDbConnectionFactory connectionFactory,
        ILogger<DatabaseMigrator> logger)
    {
        _connectionFactory = connectionFactory;
        _logger = logger;
    }

    /// <summary>
    /// Runs all pending table migrations, then all pending seed scripts, in order.
    /// </summary>
    public async Task MigrateAsync()
    {
        using var connection = _connectionFactory.CreateConnection();

        try
        {
            await EnsureMigrationHistoryTableAsync(connection);

            var appliedMigrations = (await connection.QueryAsync<string>(
                $"SELECT ScriptName FROM {MigrationHistoryTable}")).ToHashSet(StringComparer.OrdinalIgnoreCase);

            // ── Phase 1: Table migrations ────────────────────────────
            await RunScriptsAsync(connection, "tables", appliedMigrations);

            // ── Phase 2: Seed scripts ────────────────────────────────
            await RunScriptsAsync(connection, "seed", appliedMigrations);

            // ── Phase 3: Application-level seed (super-admin) ────────
            await SeedSuperAdminAsync(connection, appliedMigrations);

            _logger.LogInformation("Database migration completed successfully.");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "An error occurred while migrating the database.");
            throw;
        }
    }

    // ─────────────────────────────────────────────────────────────────
    //  Internals
    // ─────────────────────────────────────────────────────────────────

    private async Task EnsureMigrationHistoryTableAsync(IDbConnection connection)
    {
        const string sql = $"""
            IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = '__MigrationHistory')
            CREATE TABLE __MigrationHistory (
                Id          INT           IDENTITY(1,1) NOT NULL PRIMARY KEY,
                ScriptName  NVARCHAR(512) NOT NULL UNIQUE,
                AppliedAt   DATETIME2     NOT NULL DEFAULT GETUTCDATE()
            );
            """;

        await connection.ExecuteAsync(sql);
    }

    /// <summary>
    /// Discovers embedded .sql resource files in the given <paramref name="folder"/>
    /// sub-namespace, orders them by name, and executes any that haven't been applied.
    /// </summary>
    private async Task RunScriptsAsync(
        IDbConnection connection, string folder, HashSet<string> appliedMigrations)
    {
        var assembly = Assembly.GetExecutingAssembly();
        var prefix = $"FMH.Infrastructure.Persistence.Migrations.{folder}.";

        var scripts = assembly.GetManifestResourceNames()
            .Where(n => n.StartsWith(prefix, StringComparison.OrdinalIgnoreCase)
                        && n.EndsWith(".sql", StringComparison.OrdinalIgnoreCase))
            .OrderBy(n => n, StringComparer.OrdinalIgnoreCase)
            .ToList();

        foreach (var resourceName in scripts)
        {
            // Derive a friendly key: "tables/001_identity_tables.sql"
            var scriptKey = $"{folder}/{resourceName[prefix.Length..]}";

            if (appliedMigrations.Contains(scriptKey))
            {
                _logger.LogDebug("Skipping already-applied migration: {Script}", scriptKey);
                continue;
            }

            _logger.LogInformation("Applying migration: {Script}", scriptKey);

            var sql = await ReadEmbeddedResourceAsync(assembly, resourceName);

            // Split on GO batches (SQL Server requires separate executions)
            var batches = SplitOnGo(sql);
            foreach (var batch in batches)
            {
                if (!string.IsNullOrWhiteSpace(batch))
                    await connection.ExecuteAsync(batch);
            }

            await connection.ExecuteAsync(
                $"INSERT INTO {MigrationHistoryTable} (ScriptName) VALUES (@ScriptName)",
                new { ScriptName = scriptKey });

            appliedMigrations.Add(scriptKey);
        }
    }

    /// <summary>
    /// Seeds the super-admin user programmatically (password must be hashed via BCrypt).
    /// Tracked in migration history so it only runs once.
    /// </summary>
    private async Task SeedSuperAdminAsync(IDbConnection connection, HashSet<string> appliedMigrations)
    {
        const string scriptKey = "app/seed_super_admin";

        if (appliedMigrations.Contains(scriptKey))
            return;

        const string adminEmail = "admin@fmh.org";

        var adminExists = await connection.ExecuteScalarAsync<int>(
            "SELECT COUNT(1) FROM AspNetUsers WHERE NormalizedEmail = @NormalizedEmail",
            new { NormalizedEmail = adminEmail.ToUpperInvariant() });

        if (adminExists == 0)
        {
            var userId = Guid.NewGuid().ToString();

            await connection.ExecuteAsync(@"
                INSERT INTO AspNetUsers (
                    Id, UserName, NormalizedUserName,
                    Email, NormalizedEmail, EmailConfirmed,
                    PasswordHash, SecurityStamp, ConcurrencyStamp,
                    PhoneNumberConfirmed, TwoFactorEnabled,
                    LockoutEnabled, AccessFailedCount,
                    FirstName, LastName, IsActive, CreatedAt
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
                "SELECT Id FROM AspNetRoles WHERE NormalizedName = @NormalizedName",
                new { NormalizedName = "SUPERADMIN" });

            if (roleId != null)
            {
                await connection.ExecuteAsync(
                    "INSERT INTO AspNetUserRoles (UserId, RoleId) VALUES (@UserId, @RoleId)",
                    new { UserId = userId, RoleId = roleId });
            }

            _logger.LogInformation("Seeded super-admin user: {Email}", adminEmail);
        }

        await connection.ExecuteAsync(
            $"INSERT INTO {MigrationHistoryTable} (ScriptName) VALUES (@ScriptName)",
            new { ScriptName = scriptKey });
    }

    private static async Task<string> ReadEmbeddedResourceAsync(Assembly assembly, string resourceName)
    {
        await using var stream = assembly.GetManifestResourceStream(resourceName)
            ?? throw new InvalidOperationException($"Embedded resource not found: {resourceName}");

        using var reader = new StreamReader(stream);
        return await reader.ReadToEndAsync();
    }

    /// <summary>
    /// Splits a SQL script on "GO" batch separators (case-insensitive, line-level).
    /// </summary>
    private static IEnumerable<string> SplitOnGo(string sql)
    {
        return sql.Split(
            ["\r\nGO\r\n", "\nGO\n", "\r\nGO\n", "\nGO\r\n",
             "\r\nGO", "\nGO", "GO\r\n", "GO\n"],
            StringSplitOptions.RemoveEmptyEntries);
    }
}
