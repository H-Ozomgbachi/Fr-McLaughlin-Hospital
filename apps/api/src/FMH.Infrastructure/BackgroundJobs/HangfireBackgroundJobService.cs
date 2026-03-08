using System.Linq.Expressions;
using FMH.Application.Common.Interfaces;
using Hangfire;

namespace FMH.Infrastructure.BackgroundJobs;

/// <summary>
/// Hangfire-backed implementation of <see cref="IBackgroundJobService"/>.
/// Provides fire-and-forget, scheduled, recurring, and continuation job support.
/// Application code depends only on the abstraction — never on Hangfire directly.
/// </summary>
public sealed class HangfireBackgroundJobService : IBackgroundJobService
{
    public string Enqueue<T>(Expression<Func<T, Task>> methodCall)
    {
        return BackgroundJob.Enqueue(methodCall);
    }

    public string Schedule<T>(Expression<Func<T, Task>> methodCall, TimeSpan delay)
    {
        return BackgroundJob.Schedule(methodCall, delay);
    }

    public string Schedule<T>(Expression<Func<T, Task>> methodCall, DateTimeOffset enqueueAt)
    {
        return BackgroundJob.Schedule(methodCall, enqueueAt);
    }

    public void AddOrUpdateRecurring<T>(
        string recurringJobId,
        Expression<Func<T, Task>> methodCall,
        string cronExpression)
    {
        RecurringJob.AddOrUpdate(recurringJobId, methodCall, cronExpression);
    }

    public void RemoveRecurring(string recurringJobId)
    {
        RecurringJob.RemoveIfExists(recurringJobId);
    }

    public string ContinueWith<T>(string parentJobId, Expression<Func<T, Task>> methodCall)
    {
        return BackgroundJob.ContinueJobWith(parentJobId, methodCall);
    }
}
