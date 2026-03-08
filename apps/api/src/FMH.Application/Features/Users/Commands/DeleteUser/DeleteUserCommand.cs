using FMH.Application.Common.Models;
using MediatR;

namespace FMH.Application.Features.Users.Commands.DeleteUser;

public record DeleteUserCommand(string UserId) : IRequest<BaseResponse<bool>>;
