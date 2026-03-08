namespace FMH.Domain.Enums;

/// <summary>
/// Lifecycle status of a contact message.
/// </summary>
public enum ContactMessageStatus
{
    New = 0,
    Acknowledged = 1,
    Resolved = 2,
    Archived = 3
}
