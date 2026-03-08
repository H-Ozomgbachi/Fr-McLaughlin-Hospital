namespace FMH.Application.Common.Interfaces;

/// <summary>
/// Dispatches domain events collected from entities after persistence.
/// Implementation lives in Infrastructure — uses MediatR under the hood.
/// </summary>
public interface IDomainEventDispatcher
{
    /// <summary>
    /// Publishes all pending domain events from the given entity,
    /// then clears the entity's event list.
    /// </summary>
    Task DispatchEventsAsync(Domain.Common.BaseEntity entity, CancellationToken cancellationToken = default);
}
