using FMH.Domain.Common;
using FMH.Domain.Enums;

namespace FMH.Domain.Events;

/// <summary>
/// Raised when the status of a contact message changes.
/// </summary>
public sealed class ContactMessageStatusChangedEvent : DomainEvent
{
    public Guid MessageId { get; }
    public ContactMessageStatus NewStatus { get; }

    public ContactMessageStatusChangedEvent(Guid messageId, ContactMessageStatus newStatus)
    {
        MessageId = messageId;
        NewStatus = newStatus;
    }
}
