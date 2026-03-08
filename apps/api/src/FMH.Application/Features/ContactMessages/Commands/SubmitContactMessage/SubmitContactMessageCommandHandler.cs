using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Domain.Entities;
using FMH.Domain.Repositories;
using MediatR;

namespace FMH.Application.Features.ContactMessages.Commands.SubmitContactMessage;

public class SubmitContactMessageCommandHandler
    : IRequestHandler<SubmitContactMessageCommand, BaseResponse<Guid>>
{
    private readonly IContactMessageRepository _repository;
    private readonly IDomainEventDispatcher _eventDispatcher;

    public SubmitContactMessageCommandHandler(
        IContactMessageRepository repository,
        IDomainEventDispatcher eventDispatcher)
    {
        _repository = repository;
        _eventDispatcher = eventDispatcher;
    }

    public async Task<BaseResponse<Guid>> Handle(
        SubmitContactMessageCommand request, CancellationToken cancellationToken)
    {
        var message = ContactMessage.Create(
            request.FirstName,
            request.LastName,
            request.Email,
            request.Phone,
            request.Subject,
            request.Body);

        var id = await _repository.CreateAsync(message, cancellationToken);

        // Dispatch domain events (e.g. ContactMessageCreatedEvent) after persistence
        await _eventDispatcher.DispatchEventsAsync(message, cancellationToken);

        return BaseResponse<Guid>.SuccessResult(id, "Your message has been submitted. We will get back to you shortly.");
    }
}
