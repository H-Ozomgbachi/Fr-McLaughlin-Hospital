using FMH.Domain.Common;

namespace FMH.Domain.Events;

/// <summary>
/// Raised when a new contact message is submitted.
/// </summary>
public sealed class ContactMessageCreatedEvent : DomainEvent
{
    public Guid MessageId { get; }
    public string SenderEmail { get; }
    public string Subject { get; }

    public ContactMessageCreatedEvent(Guid messageId, string senderEmail, string subject)
    {
        MessageId = messageId;
        SenderEmail = senderEmail;
        Subject = subject;
    }
}
