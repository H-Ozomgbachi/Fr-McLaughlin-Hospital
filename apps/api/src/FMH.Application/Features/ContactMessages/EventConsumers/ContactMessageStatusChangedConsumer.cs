using FMH.Application.Common.Events;
using FMH.Application.Common.Interfaces;
using FMH.Domain.Enums;
using FMH.Domain.Events;
using MediatR;
using Microsoft.Extensions.Logging;

namespace FMH.Application.Features.ContactMessages.EventConsumers;

/// <summary>
/// Handles ContactMessageStatusChangedEvent.
/// Sends relevant email notifications when a message status transitions.
/// </summary>
public sealed class ContactMessageStatusChangedConsumer
    : INotificationHandler<DomainEventNotification<ContactMessageStatusChangedEvent>>
{
    private readonly IBackgroundJobService _backgroundJobs;
    private readonly ILogger<ContactMessageStatusChangedConsumer> _logger;

    public ContactMessageStatusChangedConsumer(
        IBackgroundJobService backgroundJobs,
        ILogger<ContactMessageStatusChangedConsumer> logger)
    {
        _backgroundJobs = backgroundJobs;
        _logger = logger;
    }

    public Task Handle(
        DomainEventNotification<ContactMessageStatusChangedEvent> notification,
        CancellationToken cancellationToken)
    {
        var evt = notification.DomainEvent;

        _logger.LogInformation(
            "Contact message {MessageId} status changed to {Status}.",
            evt.MessageId, evt.NewStatus);

        switch (evt.NewStatus)
        {
            case ContactMessageStatus.Acknowledged:
                _backgroundJobs.Enqueue<IEmailService>(svc =>
                    svc.SendEmailAsync(
                        "admin@fmh.org",
                        "FMH Admin",
                        $"Contact message {evt.MessageId} acknowledged",
                        $"""
                        <h2>Contact Message Acknowledged</h2>
                        <p>Message <strong>{evt.MessageId}</strong> has been acknowledged and is under review.</p>
                        """,
                        null,
                        cancellationToken));
                break;

            case ContactMessageStatus.Resolved:
                _backgroundJobs.Enqueue<IEmailService>(svc =>
                    svc.SendEmailAsync(
                        "admin@fmh.org",
                        "FMH Admin",
                        $"Contact message {evt.MessageId} resolved",
                        $"""
                        <h2>Contact Message Resolved</h2>
                        <p>Message <strong>{evt.MessageId}</strong> has been resolved.</p>
                        """,
                        null,
                        cancellationToken));
                break;
        }

        return Task.CompletedTask;
    }
}
