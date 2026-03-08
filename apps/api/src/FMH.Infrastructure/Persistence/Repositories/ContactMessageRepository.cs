using Dapper;
using FMH.Application.Common.Interfaces;
using FMH.Domain.Entities;
using FMH.Domain.Enums;
using FMH.Domain.Persistence;
using FMH.Domain.Repositories;
using Cols = FMH.Domain.Entities.ContactMessage.Columns;

namespace FMH.Infrastructure.Persistence.Repositories;

/// <summary>
/// Dapper-based repository for ContactMessage aggregate.
/// All table/column names reference constants — no raw strings.
/// </summary>
public class ContactMessageRepository : IContactMessageRepository
{
    private readonly IDbConnectionFactory _connectionFactory;

    private static readonly string SelectColumns = string.Join(", ",
        Cols.Id, Cols.FirstName, Cols.LastName, Cols.Email, Cols.Phone,
        Cols.Subject, Cols.Body, Cols.Status,
        Cols.ResolvedBy, Cols.ResolvedAt, Cols.ResolutionNotes,
        Cols.CreatedAt, Cols.CreatedBy, Cols.UpdatedAt, Cols.UpdatedBy,
        Cols.IsDeleted, Cols.DeletedBy);

    private static readonly string NotDeleted = $"{Cols.IsDeleted} = 0";

    public ContactMessageRepository(IDbConnectionFactory connectionFactory)
    {
        _connectionFactory = connectionFactory;
    }

    public async Task<ContactMessage?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            SELECT {SelectColumns}
            FROM {TableRegistry.ContactMessages}
            WHERE {Cols.Id} = @Id AND {NotDeleted}";

        return await connection.QueryFirstOrDefaultAsync<ContactMessage>(sql, new { Id = id });
    }

    public async Task<bool> ExistsAsync(Guid id, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $"SELECT COUNT(1) FROM {TableRegistry.ContactMessages} WHERE {Cols.Id} = @Id AND {NotDeleted}";
        var count = await connection.ExecuteScalarAsync<int>(sql, new { Id = id });
        return count > 0;
    }

    public async Task<Guid> CreateAsync(ContactMessage entity, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            INSERT INTO {TableRegistry.ContactMessages} (
                {Cols.Id}, {Cols.FirstName}, {Cols.LastName},
                {Cols.Email}, {Cols.Phone}, {Cols.Subject},
                {Cols.Body}, {Cols.Status},
                {Cols.CreatedAt}, {Cols.CreatedBy}
            ) VALUES (
                @Id, @FirstName, @LastName, @Email, @Phone, @Subject,
                @Body, @Status, @CreatedAt, @CreatedBy
            )";

        await connection.ExecuteAsync(sql, new
        {
            entity.Id,
            FirstName = entity.SenderName.FirstName,
            LastName = entity.SenderName.LastName,
            Email = entity.SenderEmail.Value,
            Phone = entity.SenderPhone?.Value,
            entity.Subject,
            entity.Body,
            Status = (int)entity.Status,
            entity.CreatedAt,
            entity.CreatedBy
        });

        return entity.Id;
    }

    public async Task<bool> UpdateAsync(ContactMessage entity, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            UPDATE {TableRegistry.ContactMessages}
            SET {Cols.Status} = @Status,
                {Cols.ResolvedBy} = @ResolvedBy,
                {Cols.ResolvedAt} = @ResolvedAt,
                {Cols.ResolutionNotes} = @ResolutionNotes,
                {Cols.UpdatedAt} = @UpdatedAt,
                {Cols.UpdatedBy} = @UpdatedBy
            WHERE {Cols.Id} = @Id AND {NotDeleted}";

        var rows = await connection.ExecuteAsync(sql, new
        {
            entity.Id,
            Status = (int)entity.Status,
            entity.ResolvedBy,
            entity.ResolvedAt,
            entity.ResolutionNotes,
            entity.UpdatedAt,
            entity.UpdatedBy
        });

        return rows > 0;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            UPDATE {TableRegistry.ContactMessages}
            SET {Cols.IsDeleted} = 1,
                {Cols.UpdatedAt} = @Now
            WHERE {Cols.Id} = @Id AND {NotDeleted}";

        var rows = await connection.ExecuteAsync(sql, new { Id = id, Now = DateTime.UtcNow });
        return rows > 0;
    }

    public async Task<IReadOnlyList<ContactMessage>> GetByStatusAsync(
        ContactMessageStatus status, CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();
        var sql = $@"
            SELECT {SelectColumns}
            FROM {TableRegistry.ContactMessages}
            WHERE {Cols.Status} = @Status AND {NotDeleted}
            ORDER BY {Cols.CreatedAt} DESC";

        var items = await connection.QueryAsync<ContactMessage>(sql, new { Status = (int)status });
        return items.ToList();
    }

    public async Task<(IReadOnlyList<ContactMessage> Items, int TotalCount)> GetPagedAsync(
        int pageNumber, int pageSize,
        ContactMessageStatus? statusFilter = null,
        string? searchTerm = null,
        CancellationToken cancellationToken = default)
    {
        using var connection = _connectionFactory.CreateConnection();

        var conditions = new List<string> { NotDeleted };
        if (statusFilter.HasValue)
            conditions.Add($"{Cols.Status} = @Status");
        if (!string.IsNullOrWhiteSpace(searchTerm))
            conditions.Add($"({Cols.Subject} LIKE @Search OR {Cols.Email} LIKE @Search OR {Cols.FirstName} LIKE @Search OR {Cols.LastName} LIKE @Search)");

        var whereClause = "WHERE " + string.Join(" AND ", conditions);

        var countSql = $"SELECT COUNT(*) FROM {TableRegistry.ContactMessages} {whereClause}";
        var dataSql = $@"
            SELECT {SelectColumns}
            FROM {TableRegistry.ContactMessages}
            {whereClause}
            ORDER BY {Cols.CreatedAt} DESC
            OFFSET @Offset ROWS FETCH NEXT @PageSize ROWS ONLY";

        var parameters = new
        {
            Status = statusFilter.HasValue ? (int)statusFilter.Value : 0,
            Search = string.IsNullOrWhiteSpace(searchTerm) ? null : $"%{searchTerm}%",
            Offset = (pageNumber - 1) * pageSize,
            PageSize = pageSize
        };

        var totalCount = await connection.ExecuteScalarAsync<int>(countSql, parameters);
        var items = (await connection.QueryAsync<ContactMessage>(dataSql, parameters)).ToList();

        return (items, totalCount);
    }
}
