using FMH.Application.Common.Models;
using MediatR;

namespace FMH.Application.Features.ContactMessages.Commands.SubmitContactMessage;

/// <summary>
/// Command to submit a new contact message (public endpoint — no auth required).
/// </summary>
public record SubmitContactMessageCommand : IRequest<BaseResponse<Guid>>
{
    public string FirstName { get; init; } = string.Empty;
    public string LastName { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
    public string? Phone { get; init; }
    public string Subject { get; init; } = string.Empty;
    public string Body { get; init; } = string.Empty;
}
