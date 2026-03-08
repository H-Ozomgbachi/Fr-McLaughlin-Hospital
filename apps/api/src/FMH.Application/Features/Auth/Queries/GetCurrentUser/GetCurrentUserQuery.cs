using FMH.Application.Common.Models;
using FMH.Application.Features.Auth.DTOs;
using MediatR;

namespace FMH.Application.Features.Auth.Queries.GetCurrentUser;

public record GetCurrentUserQuery : IRequest<BaseResponse<AuthUserDto>>;
