using FMH.Application.Common.Events;
using FMH.Application.Common.Interfaces;
using FMH.Domain.Events;
using MediatR;
using Microsoft.Extensions.Logging;

namespace FMH.Application.Features.ContactMessages.EventConsumers;

/// <summary>
/// Handles the ContactMessageCreatedEvent.
/// Sends an acknowledgement email to the sender and notifies the admin team
/// via a background job so the request pipeline is not blocked.
/// </summary>
public sealed class ContactMessageCreatedConsumer
    : INotificationHandler<DomainEventNotification<ContactMessageCreatedEvent>>
{
    private readonly IBackgroundJobService _backgroundJobs;
    private readonly ILogger<ContactMessageCreatedConsumer> _logger;

    public ContactMessageCreatedConsumer(
        IBackgroundJobService backgroundJobs,
        ILogger<ContactMessageCreatedConsumer> logger)
    {
        _backgroundJobs = backgroundJobs;
        _logger = logger;
    }

    public Task Handle(
        DomainEventNotification<ContactMessageCreatedEvent> notification,
        CancellationToken cancellationToken)
    {
        var evt = notification.DomainEvent;

        _logger.LogInformation(
            "Contact message {MessageId} created by {Email} — scheduling email notifications.",
            evt.MessageId, evt.SenderEmail);

        // Fire-and-forget: send acknowledgement email to the sender
        _backgroundJobs.Enqueue<IEmailService>(svc =>
            svc.SendEmailAsync(
                evt.SenderEmail,
                string.Empty,
                "We received your message — Fr. McLaughlin Hospital",
                $"""
                <h2>Thank you for contacting Fr. McLaughlin Hospital</h2>
                <p>We have received your message regarding <strong>{evt.Subject}</strong>.</p>
                <p>Our team will review your inquiry and get back to you as soon as possible.</p>
                <p>Reference ID: <code>{evt.MessageId}</code></p>
                <br />
                <p>Warm regards,<br/>Fr. McLaughlin Hospital, Shomolu — Lagos</p>
                """,
                null,
                cancellationToken));

        // Fire-and-forget: notify admin team
        _backgroundJobs.Enqueue<IEmailService>(svc =>
            svc.SendEmailAsync(
                "admin@fmh.org",
                "FMH Admin",
                $"New Contact Message: {evt.Subject}",
                $"""
                <h2>New Contact Message Received</h2>
                <p><strong>From:</strong> {evt.SenderEmail}</p>
                <p><strong>Subject:</strong> {evt.Subject}</p>
                <p><strong>Reference ID:</strong> {evt.MessageId}</p>
                <p>Please log in to the admin portal to review and respond.</p>
                """,
                null,
                cancellationToken));

        return Task.CompletedTask;
    }
}
