using FMH.Application.Common.Models;
using MediatR;

namespace FMH.Application.Features.Users.Commands.CreateUser;

public record CreateUserCommand : IRequest<BaseResponse<string>>
{
    public string FirstName { get; init; } = string.Empty;
    public string LastName { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
    public string Password { get; init; } = string.Empty;
    public List<string>? Roles { get; init; }
}
