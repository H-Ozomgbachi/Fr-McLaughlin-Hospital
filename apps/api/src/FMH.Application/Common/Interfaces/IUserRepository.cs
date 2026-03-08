using FMH.Application.Common.Models;
using FMH.Application.Features.Users.DTOs;

namespace FMH.Application.Common.Interfaces;

/// <summary>
/// Repository contract for user read/write operations.
/// Lives in Application layer because it operates on Application DTOs (user management via Identity).
/// Implementation uses Dapper in Infrastructure.
/// </summary>
public interface IUserRepository
{
    Task<UserDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default);
    Task<UserDto?> GetByEmailAsync(string email, CancellationToken cancellationToken = default);
    Task<PaginatedList<UserSummaryDto>> GetAllAsync(
        int pageNumber, int pageSize, string? searchTerm = null,
        string? sortBy = null, string? sortDirection = null,
        CancellationToken cancellationToken = default);
    Task<bool> CreateAsync(UserDto user, CancellationToken cancellationToken = default);
    Task<bool> UpdateAsync(string id, string firstName, string lastName, string? phoneNumber,
        CancellationToken cancellationToken = default);
    Task<bool> SetActiveStatusAsync(string id, bool isActive, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(string id, CancellationToken cancellationToken = default);
}
