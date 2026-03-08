using FMH.Application.Common.Models;
using FMH.Application.Features.Users.DTOs;
using MediatR;

namespace FMH.Application.Features.Users.Queries.GetUsers;

/// <summary>
/// Query to retrieve a paginated list of users.
/// </summary>
public record GetUsersQuery : IRequest<BaseResponse<PaginatedList<UserSummaryDto>>>
{
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 10;
    public string? SearchTerm { get; init; }
    public string? SortBy { get; init; }
    public string? SortDirection { get; init; }
}
