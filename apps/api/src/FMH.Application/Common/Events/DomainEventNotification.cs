using FMH.Domain.Common;
using MediatR;

namespace FMH.Application.Common.Events;

/// <summary>
/// Wraps a domain event as a MediatR notification so that domain events
/// can be published through the MediatR pipeline to their consumers.
/// </summary>
public sealed class DomainEventNotification<TEvent> : INotification
    where TEvent : DomainEvent
{
    public TEvent DomainEvent { get; }

    public DomainEventNotification(TEvent domainEvent)
    {
        DomainEvent = domainEvent;
    }
}
