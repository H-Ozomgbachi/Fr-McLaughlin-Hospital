using Dapper;
using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Application.Features.Users.DTOs;
using FMH.Domain.Persistence;
using Cols = FMH.Infrastructure.Identity.ApplicationUser.Columns;

namespace FMH.Infrastructure.Persistence.Repositories;

/// <summary>
/// Dapper-based user repository using strong-typed table and column references.
/// No raw string table/column names — all references go through TableRegistry and column constants.
/// </summary>
public class UserRepository : IUserRepository
{
    private readonly IDbConnectionFactory _connectionFactory;

    private static readonly string NotDeleted = $"u.{Cols.IsDeleted} = 0";

    public UserRepository(IDbConnectionFactory connectionFactory)
    {
        _connectionFactory = connectionFactory;
    }

    public async Task<UserDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            SELECT u.{Cols.Id}, u.{Cols.Email}, u.{Cols.FirstName}, u.{Cols.LastName},
                   u.{Cols.PhoneNumber}, u.{Cols.IsActive}, u.{Cols.CreatedAt}, u.{Cols.UpdatedAt}
            FROM {TableRegistry.Users} u
            WHERE u.{Cols.Id} = @Id AND {NotDeleted}";

        return await connection.QueryFirstOrDefaultAsync<UserDto>(sql, new { Id = id });
    }

    public async Task<UserDto?> GetByEmailAsync(string email, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            SELECT u.{Cols.Id}, u.{Cols.Email}, u.{Cols.FirstName}, u.{Cols.LastName},
                   u.{Cols.PhoneNumber}, u.{Cols.IsActive}, u.{Cols.CreatedAt}, u.{Cols.UpdatedAt}
            FROM {TableRegistry.Users} u
            WHERE u.{Cols.NormalizedEmail} = @NormalizedEmail AND {NotDeleted}";

        return await connection.QueryFirstOrDefaultAsync<UserDto>(
            sql, new { NormalizedEmail = email.ToUpperInvariant() });
    }

    public async Task<PaginatedList<UserSummaryDto>> GetAllAsync(
        int pageNumber, int pageSize, string? searchTerm = null,
        string? sortBy = null, string? sortDirection = null,
        CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();

        var whereClause = string.IsNullOrWhiteSpace(searchTerm)
            ? $"WHERE {NotDeleted}"
            : $"WHERE {NotDeleted} AND (u.{Cols.FirstName} LIKE @Search OR u.{Cols.LastName} LIKE @Search OR u.{Cols.Email} LIKE @Search)";

        // Whitelist sort columns to prevent SQL injection — map to actual column constants
        var orderColumn = (sortBy?.ToLowerInvariant()) switch
        {
            "firstname" => Cols.FirstName,
            "lastname" => Cols.LastName,
            "email" => Cols.Email,
            "isactive" => Cols.IsActive,
            "createdat" => Cols.CreatedAt,
            _ => Cols.CreatedAt
        };
        var orderDir = string.Equals(sortDirection, "asc", StringComparison.OrdinalIgnoreCase) ? "ASC" : "DESC";

        var countSql = $"SELECT COUNT(*) FROM {TableRegistry.Users} u {whereClause}";
        var dataSql = $@"
            SELECT u.{Cols.Id}, u.{Cols.Email}, u.{Cols.FirstName}, u.{Cols.LastName},
                   u.{Cols.IsActive}, u.{Cols.CreatedAt}
            FROM {TableRegistry.Users} u
            {whereClause}
            ORDER BY u.{orderColumn} {orderDir}
            OFFSET @Offset ROWS FETCH NEXT @PageSize ROWS ONLY";

        var searchParam = string.IsNullOrWhiteSpace(searchTerm) ? null : $"%{searchTerm}%";

        var parameters = new
        {
            Search = searchParam,
            Offset = (pageNumber - 1) * pageSize,
            PageSize = pageSize
        };

        var totalCount = await connection.ExecuteScalarAsync<int>(countSql, parameters);
        var items = (await connection.QueryAsync<UserSummaryDto>(dataSql, parameters)).ToList();

        return new PaginatedList<UserSummaryDto>(items, totalCount, pageNumber, pageSize);
    }

    public async Task<bool> CreateAsync(UserDto user, CancellationToken cancellationToken = default)
    {
        // User creation is handled by IdentityService. This is a no-op placeholder.
        await Task.CompletedTask;
        return true;
    }

    public async Task<bool> UpdateAsync(string id, string firstName, string lastName, string? phoneNumber,
        CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            UPDATE {TableRegistry.Users}
            SET {Cols.FirstName} = @FirstName,
                {Cols.LastName} = @LastName,
                {Cols.PhoneNumber} = @PhoneNumber,
                {Cols.UpdatedAt} = GETUTCDATE()
            WHERE {Cols.Id} = @Id AND {Cols.IsDeleted} = 0";

        var rows = await connection.ExecuteAsync(sql, new
        {
            Id = id,
            FirstName = firstName,
            LastName = lastName,
            PhoneNumber = phoneNumber
        });

        return rows > 0;
    }

    public async Task<bool> SetActiveStatusAsync(string id, bool isActive,
        CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            UPDATE {TableRegistry.Users}
            SET {Cols.IsActive} = @IsActive, {Cols.UpdatedAt} = GETUTCDATE()
            WHERE {Cols.Id} = @Id AND {Cols.IsDeleted} = 0";

        var rows = await connection.ExecuteAsync(sql, new { Id = id, IsActive = isActive });
        return rows > 0;
    }

    public async Task<bool> DeleteAsync(string id, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            UPDATE {TableRegistry.Users}
            SET {Cols.IsDeleted} = 1,
                {Cols.IsActive} = 0,
                {Cols.UpdatedAt} = GETUTCDATE()
            WHERE {Cols.Id} = @Id AND {Cols.IsDeleted} = 0";

        var rows = await connection.ExecuteAsync(sql, new { Id = id });
        return rows > 0;
    }
}
