using FMH.Domain.Entities;
using FMH.Domain.Enums;

namespace FMH.Domain.Repositories;

/// <summary>
/// Repository contract for ContactMessage aggregate.
/// Defined in Domain layer per DDD — implementations reside in Infrastructure.
/// </summary>
public interface IContactMessageRepository : IRepository<ContactMessage>
{
    Task<IReadOnlyList<ContactMessage>> GetByStatusAsync(
        ContactMessageStatus status, CancellationToken cancellationToken = default);

    Task<(IReadOnlyList<ContactMessage> Items, int TotalCount)> GetPagedAsync(
        int pageNumber,
        int pageSize,
        ContactMessageStatus? statusFilter = null,
        string? searchTerm = null,
        CancellationToken cancellationToken = default);
}
