using FMH.Application.Common.Models;
using FMH.Application.Features.Auth.DTOs;
using MediatR;

namespace FMH.Application.Features.Auth.Commands.Login;

public record LoginCommand(string Email, string Password) : IRequest<BaseResponse<AuthTokenDto>>;
