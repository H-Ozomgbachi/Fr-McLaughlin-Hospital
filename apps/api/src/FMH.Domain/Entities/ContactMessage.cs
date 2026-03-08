using FMH.Domain.Common;
using FMH.Domain.Enums;
using FMH.Domain.Events;
using FMH.Domain.ValueObjects;

namespace FMH.Domain.Entities;

/// <summary>
/// Domain entity representing a message submitted via the hospital's Contact Us form.
/// Demonstrates full DDD: rich domain model, value objects, domain events, and lifecycle guards.
/// </summary>
public sealed class ContactMessage : BaseEntity
{
    public FullName SenderName { get; private set; } = null!;
    public Email SenderEmail { get; private set; } = null!;
    public PhoneNumber? SenderPhone { get; private set; }
    public string Subject { get; private set; } = string.Empty;
    public string Body { get; private set; } = string.Empty;
    public ContactMessageStatus Status { get; private set; }
    public string? ResolvedBy { get; private set; }
    public DateTime? ResolvedAt { get; private set; }
    public string? ResolutionNotes { get; private set; }

    private ContactMessage() { } // Required for Dapper mapping

    /// <summary>
    /// Factory method — enforces all creation invariants.
    /// </summary>
    public static ContactMessage Create(
        string firstName,
        string lastName,
        string email,
        string? phone,
        string subject,
        string body,
        string? createdBy = null)
    {
        if (string.IsNullOrWhiteSpace(subject))
            throw new ArgumentException("Subject is required.", nameof(subject));

        if (subject.Length > 200)
            throw new ArgumentException("Subject must not exceed 200 characters.", nameof(subject));

        if (string.IsNullOrWhiteSpace(body))
            throw new ArgumentException("Message body is required.", nameof(body));

        if (body.Length > 4000)
            throw new ArgumentException("Message body must not exceed 4000 characters.", nameof(body));

        var message = new ContactMessage
        {
            SenderName = FullName.Create(firstName, lastName),
            SenderEmail = Email.Create(email),
            SenderPhone = string.IsNullOrWhiteSpace(phone) ? null : PhoneNumber.Create(phone),
            Subject = subject.Trim(),
            Body = body.Trim(),
            Status = ContactMessageStatus.New
        };

        if (!string.IsNullOrWhiteSpace(createdBy))
            message.SetCreatedBy(createdBy);

        message.AddDomainEvent(new ContactMessageCreatedEvent(message.Id, email, subject));

        return message;
    }

    /// <summary>
    /// Marks the message as acknowledged (being reviewed).
    /// </summary>
    public void Acknowledge(string userId)
    {
        if (Status != ContactMessageStatus.New)
            throw new InvalidOperationException("Only new messages can be acknowledged.");

        Status = ContactMessageStatus.Acknowledged;
        SetUpdatedBy(userId);
        AddDomainEvent(new ContactMessageStatusChangedEvent(Id, Status));
    }

    /// <summary>
    /// Marks the message as resolved with notes.
    /// </summary>
    public void Resolve(string userId, string notes)
    {
        if (Status == ContactMessageStatus.Resolved)
            throw new InvalidOperationException("Message is already resolved.");

        if (string.IsNullOrWhiteSpace(notes))
            throw new ArgumentException("Resolution notes are required.", nameof(notes));

        Status = ContactMessageStatus.Resolved;
        ResolvedBy = userId;
        ResolvedAt = DateTime.UtcNow;
        ResolutionNotes = notes.Trim();
        SetUpdatedBy(userId);
        AddDomainEvent(new ContactMessageStatusChangedEvent(Id, Status));
    }

    /// <summary>
    /// Archives a resolved message.
    /// </summary>
    public void Archive(string userId)
    {
        if (Status != ContactMessageStatus.Resolved)
            throw new InvalidOperationException("Only resolved messages can be archived.");

        Status = ContactMessageStatus.Archived;
        SetUpdatedBy(userId);
    }

    // ── Column Definitions ───────────────────────────────────────────

    /// <summary>
    /// Strong-typed column name constants for the ContactMessages table.
    /// All Dapper SQL queries MUST reference these — never raw strings.
    /// </summary>
    public static class Columns
    {
        public const string Id = "Id";
        public const string FirstName = "FirstName";
        public const string LastName = "LastName";
        public const string Email = "Email";
        public const string Phone = "Phone";
        public const string Subject = "Subject";
        public const string Body = "Body";
        public const string Status = "Status";
        public const string ResolvedBy = "ResolvedBy";
        public const string ResolvedAt = "ResolvedAt";
        public const string ResolutionNotes = "ResolutionNotes";
        public const string CreatedAt = "CreatedAt";
        public const string CreatedBy = "CreatedBy";
        public const string UpdatedAt = "UpdatedAt";
        public const string UpdatedBy = "UpdatedBy";
        public const string IsDeleted = "IsDeleted";
        public const string DeletedBy = "DeletedBy";
    }
}
