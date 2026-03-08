using FMH.Application.Features.Users.DTOs;

namespace FMH.Application.Common.Interfaces;

/// <summary>
/// Abstraction for identity/authentication operations.
/// </summary>
public interface IIdentityService
{
    Task<(bool Succeeded, string UserId)> CreateUserAsync(
        string email, string password, string firstName, string lastName);

    Task<bool> ValidateCredentialsAsync(string email, string password);
    Task<string?> GetUserIdByEmailAsync(string email);
    Task<UserDto?> GetUserByIdAsync(string userId);
    Task<bool> IsEmailUniqueAsync(string email);
    Task<bool> UpdateUserAsync(string userId, string email, string firstName, string lastName);
    Task UpdateRolesAsync(string userId, List<string> roles);
    Task<IList<string>> GetUserRolesAsync(string userId);
    Task AddToRoleAsync(string userId, string role);
    Task RemoveFromRoleAsync(string userId, string role);
    Task<bool> DeleteUserAsync(string userId);
}
