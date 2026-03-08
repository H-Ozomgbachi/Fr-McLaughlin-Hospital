using Hangfire.Dashboard;

namespace FMH.Infrastructure.BackgroundJobs;

/// <summary>
/// Authorization filter for the Hangfire Dashboard.
/// In production, restricts access to authenticated users with SuperAdmin or Admin role.
/// In development, allows all requests.
/// </summary>
public sealed class HangfireDashboardAuthFilter : IDashboardAuthorizationFilter
{
    private readonly bool _isDevelopment;

    public HangfireDashboardAuthFilter(bool isDevelopment)
    {
        _isDevelopment = isDevelopment;
    }

    public bool Authorize(DashboardContext context)
    {
        if (_isDevelopment)
            return true;

        var httpContext = context.GetHttpContext();
        var user = httpContext.User;

        return user.Identity?.IsAuthenticated == true
               && (user.IsInRole("SuperAdmin") || user.IsInRole("Admin"));
    }
}
