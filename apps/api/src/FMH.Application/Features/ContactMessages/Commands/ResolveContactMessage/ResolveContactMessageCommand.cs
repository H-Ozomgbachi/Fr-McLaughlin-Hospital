using FMH.Application.Common.Models;
using MediatR;

namespace FMH.Application.Features.ContactMessages.Commands.ResolveContactMessage;

/// <summary>
/// Command to resolve a contact message (admin only).
/// </summary>
public record ResolveContactMessageCommand(
    Guid MessageId,
    string ResolutionNotes) : IRequest<BaseResponse<bool>>;
