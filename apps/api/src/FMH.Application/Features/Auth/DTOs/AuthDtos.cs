namespace FMH.Application.Features.Auth.DTOs;

public record AuthTokenDto(
    string AccessToken,
    string RefreshToken,
    DateTime ExpiresAt);

public record AuthUserDto(
    string Id,
    string Email,
    string FirstName,
    string LastName,
    IList<string> Roles);
