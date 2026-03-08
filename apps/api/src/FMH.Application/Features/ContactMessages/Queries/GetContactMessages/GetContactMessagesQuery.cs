using FMH.Application.Common.Models;
using FMH.Application.Features.ContactMessages.DTOs;
using FMH.Domain.Entities;
using FMH.Domain.Enums;
using FMH.Domain.Repositories;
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

public class GetContactMessagesQueryHandler
    : IRequestHandler<GetContactMessagesQuery, BaseResponse<PaginatedList<ContactMessageSummaryDto>>>
{
    private readonly IContactMessageRepository _repository;

    public GetContactMessagesQueryHandler(IContactMessageRepository repository)
    {
        _repository = repository;
    }

    public async Task<BaseResponse<PaginatedList<ContactMessageSummaryDto>>> Handle(
        GetContactMessagesQuery request, CancellationToken cancellationToken)
    {
        ContactMessageStatus? statusFilter = null;
        if (!string.IsNullOrWhiteSpace(request.StatusFilter)
            && Enum.TryParse<ContactMessageStatus>(request.StatusFilter, true, out var parsed))
        {
            statusFilter = parsed;
        }

        var (items, totalCount) = await _repository.GetPagedAsync(
            request.PageNumber,
            request.PageSize,
            statusFilter,
            request.SearchTerm,
            cancellationToken);

        var dtos = items.Select(m => new ContactMessageSummaryDto
        {
            Id = m.Id,
            SenderName = $"{m.SenderName.FirstName} {m.SenderName.LastName}",
            Email = m.SenderEmail.Value,
            Subject = m.Subject,
            Status = m.Status.ToString(),
            CreatedAt = m.CreatedAt
        }).ToList();

        var result = new PaginatedList<ContactMessageSummaryDto>(
            dtos, totalCount, request.PageNumber, request.PageSize);

        return BaseResponse<PaginatedList<ContactMessageSummaryDto>>.SuccessResult(result);
    }
}
