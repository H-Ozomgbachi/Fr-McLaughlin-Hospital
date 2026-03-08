using FMH.Application.Common.Models;
using FMH.Application.Features.ContactMessages.DTOs;
using FMH.Domain.Exceptions;
using FMH.Domain.Repositories;
using MediatR;

namespace FMH.Application.Features.ContactMessages.Queries.GetContactMessageById;

/// <summary>
/// Query to retrieve a single contact message by ID.
/// </summary>
public record GetContactMessageByIdQuery(Guid Id) : IRequest<BaseResponse<ContactMessageDto>>;

public class GetContactMessageByIdQueryHandler
    : IRequestHandler<GetContactMessageByIdQuery, BaseResponse<ContactMessageDto>>
{
    private readonly IContactMessageRepository _repository;

    public GetContactMessageByIdQueryHandler(IContactMessageRepository repository)
    {
        _repository = repository;
    }

    public async Task<BaseResponse<ContactMessageDto>> Handle(
        GetContactMessageByIdQuery request, CancellationToken cancellationToken)
    {
        var message = await _repository.GetByIdAsync(request.Id, cancellationToken);
        if (message is null)
            throw new NotFoundException("ContactMessage", request.Id);

        var dto = new ContactMessageDto
        {
            Id = message.Id,
            FirstName = message.SenderName.FirstName,
            LastName = message.SenderName.LastName,
            Email = message.SenderEmail.Value,
            Phone = message.SenderPhone?.Value,
            Subject = message.Subject,
            Body = message.Body,
            Status = message.Status.ToString(),
            ResolvedBy = message.ResolvedBy,
            ResolvedAt = message.ResolvedAt,
            ResolutionNotes = message.ResolutionNotes,
            CreatedAt = message.CreatedAt,
            UpdatedAt = message.UpdatedAt
        };

        return BaseResponse<ContactMessageDto>.SuccessResult(dto);
    }
}
