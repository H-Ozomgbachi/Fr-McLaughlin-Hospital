namespace FMH.Application.Common.Interfaces;

/// <summary>
/// JWT token generation service contract.
/// </summary>
public interface ITokenService
{
    Task<(string AccessToken, string RefreshToken, DateTime ExpiresAt)> GenerateTokensAsync(
        string userId, string email, IList<string> roles);
}
