using FMH.Application.Common.Events;
using FMH.Application.Common.Interfaces;
using FMH.Domain.Common;
using MediatR;
using Microsoft.Extensions.Logging;

namespace FMH.Infrastructure.Events;

/// <summary>
/// Dispatches domain events from entities through MediatR as notifications.
/// After dispatching, clears the entity's event list to prevent re-publishing.
/// </summary>
public sealed class DomainEventDispatcher : IDomainEventDispatcher
{
    private readonly IPublisher _publisher;
    private readonly ILogger<DomainEventDispatcher> _logger;

    public DomainEventDispatcher(IPublisher publisher, ILogger<DomainEventDispatcher> logger)
    {
        _publisher = publisher;
        _logger = logger;
    }

    public async Task DispatchEventsAsync(BaseEntity entity, CancellationToken cancellationToken = default)
    {
        var domainEvents = entity.DomainEvents.ToList();

        if (domainEvents.Count == 0)
            return;

        entity.ClearDomainEvents();

        foreach (var domainEvent in domainEvents)
        {
            _logger.LogDebug(
                "Publishing domain event {EventType} (Id: {EventId}).",
                domainEvent.GetType().Name,
                domainEvent.EventId);

            // Create DomainEventNotification<TConcreteEvent> via reflection
            var notificationType = typeof(DomainEventNotification<>).MakeGenericType(domainEvent.GetType());
            var notification = Activator.CreateInstance(notificationType, domainEvent)
                ?? throw new InvalidOperationException(
                    $"Could not create DomainEventNotification for {domainEvent.GetType().Name}");

            await _publisher.Publish(notification, cancellationToken);
        }
    }
}
