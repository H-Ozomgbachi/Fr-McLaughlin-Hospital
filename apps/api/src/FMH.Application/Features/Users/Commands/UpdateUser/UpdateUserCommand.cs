using FMH.Application.Common.Models;
using MediatR;

namespace FMH.Application.Features.Users.Commands.UpdateUser;

public record UpdateUserCommand(
    string UserId,
    string FirstName,
    string LastName,
    string Email,
    List<string>? Roles = null) : IRequest<BaseResponse<string>>;
