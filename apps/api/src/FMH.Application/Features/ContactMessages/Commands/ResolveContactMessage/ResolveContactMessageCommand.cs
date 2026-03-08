using FMH.Application.Common.Models;
using FMH.Domain.Exceptions;
using FMH.Domain.Repositories;
using MediatR;

namespace FMH.Application.Features.ContactMessages.Commands.ResolveContactMessage;

/// <summary>
/// Command to resolve a contact message (admin only).
/// </summary>
public record ResolveContactMessageCommand(
    Guid MessageId,
    string ResolutionNotes) : IRequest<BaseResponse<bool>>;

public class ResolveContactMessageCommandHandler
    : IRequestHandler<ResolveContactMessageCommand, BaseResponse<bool>>
{
    private readonly IContactMessageRepository _repository;
    private readonly Common.Interfaces.ICurrentUserService _currentUser;

    public ResolveContactMessageCommandHandler(
        IContactMessageRepository repository,
        Common.Interfaces.ICurrentUserService currentUser)
    {
        _repository = repository;
        _currentUser = currentUser;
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

        return BaseResponse<bool>.SuccessResult(true, "Message resolved successfully.");
    }
}
