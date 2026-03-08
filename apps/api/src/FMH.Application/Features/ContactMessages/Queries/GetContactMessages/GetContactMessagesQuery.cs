using FMH.Application.Common.Models;
using FMH.Application.Features.ContactMessages.DTOs;
using MediatR;

namespace FMH.Application.Features.ContactMessages.Queries.GetContactMessages;

/// <summary>
/// Query to retrieve a paginated list of contact messages (admin only).
/// </summary>
public record GetContactMessagesQuery : IRequest<BaseResponse<PaginatedList<ContactMessageSummaryDto>>>
{
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 10;
    public string? StatusFilter { get; init; }
    public string? SearchTerm { get; init; }
}
