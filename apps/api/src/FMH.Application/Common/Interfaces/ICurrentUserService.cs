namespace FMH.Application.Common.Interfaces;

/// <summary>
/// Provides access to the current authenticated user's context.
/// </summary>
public interface ICurrentUserService
{
    string? UserId { get; }
    string? Email { get; }
    IEnumerable<string> Roles { get; }
    bool IsAuthenticated { get; }
    bool IsInRole(string role);
}
