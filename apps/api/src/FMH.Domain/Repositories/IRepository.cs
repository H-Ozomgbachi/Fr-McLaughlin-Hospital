namespace FMH.Domain.Repositories;

/// <summary>
/// Generic repository contract for domain entities.
/// Defined in Domain layer per DDD — implementations live in Infrastructure.
/// </summary>
public interface IRepository<T> where T : Common.BaseEntity
{
    Task<T?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<bool> ExistsAsync(Guid id, CancellationToken cancellationToken = default);
    Task<Guid> CreateAsync(T entity, CancellationToken cancellationToken = default);
    Task<bool> UpdateAsync(T entity, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}
