using FMH.Application.Common.Models;
using FMH.Application.Features.Users.DTOs;
using MediatR;

namespace FMH.Application.Features.Users.Queries.GetUserById;

/// <summary>
/// Query to retrieve a single user by ID.
/// </summary>
public record GetUserByIdQuery(string Id) : IRequest<BaseResponse<UserDto>>;
