namespace FMH.Application.Common.Interfaces;

/// <summary>
/// Abstraction for scheduling background jobs.
/// Implementation uses Hangfire — application code never depends on Hangfire directly.
/// </summary>
public interface IBackgroundJobService
{
    /// <summary>
    /// Enqueues a fire-and-forget job that runs as soon as possible.
    /// Returns the job ID.
    /// </summary>
    string Enqueue<T>(System.Linq.Expressions.Expression<Func<T, Task>> methodCall);

    /// <summary>
    /// Schedules a job to run after the specified delay.
    /// Returns the job ID.
    /// </summary>
    string Schedule<T>(System.Linq.Expressions.Expression<Func<T, Task>> methodCall, TimeSpan delay);

    /// <summary>
    /// Schedules a job to run at a specific UTC date/time.
    /// Returns the job ID.
    /// </summary>
    string Schedule<T>(System.Linq.Expressions.Expression<Func<T, Task>> methodCall, DateTimeOffset enqueueAt);

    /// <summary>
    /// Creates or updates a recurring job using a Cron expression.
    /// </summary>
    void AddOrUpdateRecurring<T>(
        string recurringJobId,
        System.Linq.Expressions.Expression<Func<T, Task>> methodCall,
        string cronExpression);

    /// <summary>
    /// Removes a recurring job by its ID.
    /// </summary>
    void RemoveRecurring(string recurringJobId);

    /// <summary>
    /// Enqueues a continuation job that runs after the specified parent job completes.
    /// Returns the continuation job ID.
    /// </summary>
    string ContinueWith<T>(string parentJobId, System.Linq.Expressions.Expression<Func<T, Task>> methodCall);
}
