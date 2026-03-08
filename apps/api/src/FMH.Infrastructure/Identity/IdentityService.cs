using Dapper;
using FMH.Application.Common.Interfaces;
using FMH.Application.Features.Users.DTOs;
using FMH.Domain.Persistence;
using Microsoft.Extensions.Logging;
using Cols = FMH.Infrastructure.Identity.ApplicationUser.Columns;
using RoleCols = FMH.Infrastructure.Identity.ApplicationUser.RoleColumns;
using UserRoleCols = FMH.Infrastructure.Identity.ApplicationUser.UserRoleColumns;

namespace FMH.Infrastructure.Identity;

/// <summary>
/// Production-ready identity service using Dapper + BCrypt.
/// No EF Core or ASP.NET Core Identity dependency.
/// Implements account lockout, password strength enforcement, and audit logging.
/// </summary>
public class IdentityService : IIdentityService
{
    private readonly IDbConnectionFactory _connectionFactory;
    private readonly ILogger<IdentityService> _logger;

    // Account lockout settings
    private const int MaxFailedAccessAttempts = 5;
    private static readonly TimeSpan LockoutDuration = TimeSpan.FromMinutes(15);

    public IdentityService(IDbConnectionFactory connectionFactory, ILogger<IdentityService> logger)
    {
        _connectionFactory = connectionFactory;
        _logger = logger;
    }

    public async Task<(bool Succeeded, string UserId)> CreateUserAsync(
        string email, string password, string firstName, string lastName)
    {
        using var connection = _connectionFactory.CreateConnection();

        var user = new ApplicationUser
        {
            Id = Guid.NewGuid().ToString(),
            UserName = email,
            NormalizedUserName = email.ToUpperInvariant(),
            Email = email,
            NormalizedEmail = email.ToUpperInvariant(),
            EmailConfirmed = false,
            PasswordHash = PasswordHasher.HashPassword(password),
            SecurityStamp = Guid.NewGuid().ToString(),
            ConcurrencyStamp = Guid.NewGuid().ToString(),
            LockoutEnabled = true,
            AccessFailedCount = 0,
            FirstName = firstName,
            LastName = lastName,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };

        var sql = $@"
            INSERT INTO {TableRegistry.Users} (
                {Cols.Id}, {Cols.UserName}, {Cols.NormalizedUserName},
                {Cols.Email}, {Cols.NormalizedEmail}, {Cols.EmailConfirmed},
                {Cols.PasswordHash}, {Cols.SecurityStamp}, {Cols.ConcurrencyStamp},
                {Cols.PhoneNumberConfirmed}, {Cols.TwoFactorEnabled},
                {Cols.LockoutEnabled}, {Cols.AccessFailedCount},
                {Cols.FirstName}, {Cols.LastName},
                {Cols.IsActive}, {Cols.CreatedAt}
            ) VALUES (
                @Id, @UserName, @NormalizedUserName,
                @Email, @NormalizedEmail, @EmailConfirmed,
                @PasswordHash, @SecurityStamp, @ConcurrencyStamp,
                @PhoneNumberConfirmed, @TwoFactorEnabled,
                @LockoutEnabled, @AccessFailedCount,
                @FirstName, @LastName,
                @IsActive, @CreatedAt
            )";

        try
        {
            var rows = await connection.ExecuteAsync(sql, user);
            _logger.LogInformation("Created user {Email} with ID {UserId}", email, user.Id);
            return (rows > 0, user.Id);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to create user {Email}", email);
            return (false, string.Empty);
        }
    }

    public async Task<bool> ValidateCredentialsAsync(string email, string password)
    {
        using var connection = _connectionFactory.CreateConnection();

        var sql = $@"
            SELECT {Cols.Id}, {Cols.PasswordHash}, {Cols.IsActive},
                   {Cols.LockoutEnabled}, {Cols.LockoutEnd}, {Cols.AccessFailedCount}
            FROM {TableRegistry.Users}
            WHERE {Cols.NormalizedEmail} = @NormalizedEmail";

        var user = await connection.QueryFirstOrDefaultAsync<dynamic>(
            sql, new { NormalizedEmail = email.ToUpperInvariant() });

        if (user == null)
            return false;

        if (!(bool)user.IsActive)
        {
            _logger.LogWarning("Login attempt for deactivated account: {Email}", email);
            return false;
        }

        // Check lockout
        if ((bool)user.LockoutEnabled && user.LockoutEnd != null)
        {
            var lockoutEnd = (DateTimeOffset)user.LockoutEnd;
            if (lockoutEnd > DateTimeOffset.UtcNow)
            {
                _logger.LogWarning("Account locked out: {Email}, until {LockoutEnd}", email, lockoutEnd);
                return false;
            }
        }

        var isValid = PasswordHasher.VerifyPassword(password, (string)user.PasswordHash);

        if (!isValid)
        {
            await IncrementAccessFailedCountAsync(connection, (string)user.Id, (int)user.AccessFailedCount);
            return false;
        }

        // Reset failed count on successful login
        if ((int)user.AccessFailedCount > 0)
        {
            await ResetAccessFailedCountAsync(connection, (string)user.Id);
        }

        return true;
    }

    public async Task<string?> GetUserIdByEmailAsync(string email)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $"SELECT {Cols.Id} FROM {TableRegistry.Users} WHERE {Cols.NormalizedEmail} = @NormalizedEmail";
        return await connection.QueryFirstOrDefaultAsync<string>(
            sql, new { NormalizedEmail = email.ToUpperInvariant() });
    }

    public async Task<UserDto?> GetUserByIdAsync(string userId)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            SELECT {Cols.Id}, {Cols.Email}, {Cols.FirstName}, {Cols.LastName},
                   {Cols.PhoneNumber}, {Cols.IsActive}, {Cols.CreatedAt}, {Cols.UpdatedAt}
            FROM {TableRegistry.Users}
            WHERE {Cols.Id} = @Id";

        return await connection.QueryFirstOrDefaultAsync<UserDto>(sql, new { Id = userId });
    }

    public async Task<bool> IsEmailUniqueAsync(string email)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $"SELECT COUNT(1) FROM {TableRegistry.Users} WHERE {Cols.NormalizedEmail} = @NormalizedEmail";
        var count = await connection.ExecuteScalarAsync<int>(
            sql, new { NormalizedEmail = email.ToUpperInvariant() });
        return count == 0;
    }

    public async Task<bool> UpdateUserAsync(string userId, string email, string firstName, string lastName)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            UPDATE {TableRegistry.Users}
            SET {Cols.Email} = @Email,
                {Cols.NormalizedEmail} = @NormalizedEmail,
                {Cols.UserName} = @Email,
                {Cols.NormalizedUserName} = @NormalizedEmail,
                {Cols.FirstName} = @FirstName,
                {Cols.LastName} = @LastName,
                {Cols.UpdatedAt} = @UpdatedAt,
                {Cols.SecurityStamp} = @SecurityStamp
            WHERE {Cols.Id} = @Id";

        var rows = await connection.ExecuteAsync(sql, new
        {
            Id = userId,
            Email = email,
            NormalizedEmail = email.ToUpperInvariant(),
            FirstName = firstName,
            LastName = lastName,
            UpdatedAt = DateTime.UtcNow,
            SecurityStamp = Guid.NewGuid().ToString()
        });

        return rows > 0;
    }

    public async Task UpdateRolesAsync(string userId, List<string> roles)
    {
        using var connection = _connectionFactory.CreateConnection();
        using var transaction = connection.BeginTransaction();

        try
        {
            // Remove all existing roles
            var deleteSql = $"DELETE FROM {TableRegistry.UserRoles} WHERE {UserRoleCols.UserId} = @UserId";
            await connection.ExecuteAsync(deleteSql, new { UserId = userId }, transaction);

            // Add new roles
            foreach (var roleName in roles)
            {
                var roleIdSql = $"SELECT {RoleCols.Id} FROM {TableRegistry.Roles} WHERE {RoleCols.NormalizedName} = @NormalizedName";
                var roleId = await connection.QueryFirstOrDefaultAsync<string>(
                    roleIdSql, new { NormalizedName = roleName.ToUpperInvariant() }, transaction);

                if (roleId != null)
                {
                    var insertSql = $"INSERT INTO {TableRegistry.UserRoles} ({UserRoleCols.UserId}, {UserRoleCols.RoleId}) VALUES (@UserId, @RoleId)";
                    await connection.ExecuteAsync(insertSql, new { UserId = userId, RoleId = roleId }, transaction);
                }
            }

            transaction.Commit();
        }
        catch
        {
            transaction.Rollback();
            throw;
        }
    }

    public async Task<IList<string>> GetUserRolesAsync(string userId)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            SELECT r.{RoleCols.Name}
            FROM {TableRegistry.UserRoles} ur
            INNER JOIN {TableRegistry.Roles} r ON ur.{UserRoleCols.RoleId} = r.{RoleCols.Id}
            WHERE ur.{UserRoleCols.UserId} = @UserId";

        var roles = await connection.QueryAsync<string>(sql, new { UserId = userId });
        return roles.ToList();
    }

    public async Task AddToRoleAsync(string userId, string role)
    {
        using var connection = _connectionFactory.CreateConnection();

        var roleIdSql = $"SELECT {RoleCols.Id} FROM {TableRegistry.Roles} WHERE {RoleCols.NormalizedName} = @NormalizedName";
        var roleId = await connection.QueryFirstOrDefaultAsync<string>(
            roleIdSql, new { NormalizedName = role.ToUpperInvariant() });

        if (roleId == null)
        {
            _logger.LogWarning("Attempted to add user {UserId} to non-existent role {Role}", userId, role);
            return;
        }

        // Check if already assigned
        var existsSql = $@"SELECT COUNT(1) FROM {TableRegistry.UserRoles}
                          WHERE {UserRoleCols.UserId} = @UserId AND {UserRoleCols.RoleId} = @RoleId";
        var exists = await connection.ExecuteScalarAsync<int>(existsSql, new { UserId = userId, RoleId = roleId });

        if (exists > 0) return;

        var sql = $"INSERT INTO {TableRegistry.UserRoles} ({UserRoleCols.UserId}, {UserRoleCols.RoleId}) VALUES (@UserId, @RoleId)";
        await connection.ExecuteAsync(sql, new { UserId = userId, RoleId = roleId });
    }

    public async Task RemoveFromRoleAsync(string userId, string role)
    {
        using var connection = _connectionFactory.CreateConnection();

        var roleIdSql = $"SELECT {RoleCols.Id} FROM {TableRegistry.Roles} WHERE {RoleCols.NormalizedName} = @NormalizedName";
        var roleId = await connection.QueryFirstOrDefaultAsync<string>(
            roleIdSql, new { NormalizedName = role.ToUpperInvariant() });

        if (roleId == null) return;

        var sql = $"DELETE FROM {TableRegistry.UserRoles} WHERE {UserRoleCols.UserId} = @UserId AND {UserRoleCols.RoleId} = @RoleId";
        await connection.ExecuteAsync(sql, new { UserId = userId, RoleId = roleId });
    }

    public async Task<bool> DeleteUserAsync(string userId)
    {
        using var connection = _connectionFactory.CreateConnection();
        using var transaction = connection.BeginTransaction();

        try
        {
            // Delete related records first (referential integrity)
            await connection.ExecuteAsync(
                $"DELETE FROM {TableRegistry.UserRoles} WHERE {UserRoleCols.UserId} = @UserId",
                new { UserId = userId }, transaction);
            await connection.ExecuteAsync(
                $"DELETE FROM {TableRegistry.UserClaims} WHERE UserId = @UserId",
                new { UserId = userId }, transaction);
            await connection.ExecuteAsync(
                $"DELETE FROM {TableRegistry.UserLogins} WHERE UserId = @UserId",
                new { UserId = userId }, transaction);
            await connection.ExecuteAsync(
                $"DELETE FROM {TableRegistry.UserTokens} WHERE UserId = @UserId",
                new { UserId = userId }, transaction);

            // Delete the user
            var rows = await connection.ExecuteAsync(
                $"DELETE FROM {TableRegistry.Users} WHERE {Cols.Id} = @Id",
                new { Id = userId }, transaction);

            transaction.Commit();
            return rows > 0;
        }
        catch
        {
            transaction.Rollback();
            throw;
        }
    }

    // ── Private helpers ─────────────────────────────────────────────────

    private async Task IncrementAccessFailedCountAsync(
        System.Data.IDbConnection connection, string userId, int currentCount)
    {
        var newCount = currentCount + 1;
        string sql;

        if (newCount >= MaxFailedAccessAttempts)
        {
            sql = $@"
                UPDATE {TableRegistry.Users}
                SET {Cols.AccessFailedCount} = @Count,
                    {Cols.LockoutEnd} = @LockoutEnd
                WHERE {Cols.Id} = @Id";

            await connection.ExecuteAsync(sql, new
            {
                Id = userId,
                Count = newCount,
                LockoutEnd = DateTimeOffset.UtcNow.Add(LockoutDuration)
            });

            _logger.LogWarning("Account locked out after {Attempts} failed attempts: {UserId}",
                newCount, userId);
        }
        else
        {
            sql = $@"
                UPDATE {TableRegistry.Users}
                SET {Cols.AccessFailedCount} = @Count
                WHERE {Cols.Id} = @Id";

            await connection.ExecuteAsync(sql, new { Id = userId, Count = newCount });
        }
    }

    private async Task ResetAccessFailedCountAsync(System.Data.IDbConnection connection, string userId)
    {
        var sql = $@"
            UPDATE {TableRegistry.Users}
            SET {Cols.AccessFailedCount} = 0, {Cols.LockoutEnd} = NULL
            WHERE {Cols.Id} = @Id";

        await connection.ExecuteAsync(sql, new { Id = userId });
    }
}
