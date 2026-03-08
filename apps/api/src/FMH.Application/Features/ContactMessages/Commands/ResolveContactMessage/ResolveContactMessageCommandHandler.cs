using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Domain.Exceptions;
using FMH.Domain.Repositories;
using MediatR;

namespace FMH.Application.Features.ContactMessages.Commands.ResolveContactMessage;

public class ResolveContactMessageCommandHandler
    : IRequestHandler<ResolveContactMessageCommand, BaseResponse<bool>>
{
    private readonly IContactMessageRepository _repository;
    private readonly ICurrentUserService _currentUser;
    private readonly IDomainEventDispatcher _eventDispatcher;

    public ResolveContactMessageCommandHandler(
        IContactMessageRepository repository,
        ICurrentUserService currentUser,
        IDomainEventDispatcher eventDispatcher)
    {
        _repository = repository;
        _currentUser = currentUser;
        _eventDispatcher = eventDispatcher;
    }

    public async Task<BaseResponse<bool>> Handle(
        ResolveContactMessageCommand request, CancellationToken cancellationToken)
    {
        var message = await _repository.GetByIdAsync(request.MessageId, cancellationToken);
        if (message is null)
            throw new NotFoundException("ContactMessage", request.MessageId);

        var userId = _currentUser.UserId
            ?? throw new ForbiddenException("User is not authenticated.");

        message.Resolve(userId, request.ResolutionNotes);

        var success = await _repository.UpdateAsync(message, cancellationToken);
        if (!success)
            return BaseResponse<bool>.FailureResult("Failed to resolve message.");

        // Dispatch domain events (e.g. ContactMessageStatusChangedEvent) after persistence
        await _eventDispatcher.DispatchEventsAsync(message, cancellationToken);

        return BaseResponse<bool>.SuccessResult(true, "Message resolved successfully.");
    }
}
