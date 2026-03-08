using System.Text;
using FMH.Application.Common.Interfaces;
using FMH.Domain.Repositories;
using FMH.Infrastructure.BackgroundJobs;
using FMH.Infrastructure.Email;
using FMH.Infrastructure.Events;
using FMH.Infrastructure.Identity;
using FMH.Infrastructure.Persistence;
using FMH.Infrastructure.Persistence.Migrations;
using FMH.Infrastructure.Persistence.Repositories;
using FMH.Infrastructure.Services;
using Hangfire;
using Hangfire.SqlServer;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;

namespace FMH.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services, IConfiguration configuration)
    {
        // ── Database (Dapper only — no EF Core) ──────────────────────
        services.AddSingleton<IDbConnectionFactory, SqlConnectionFactory>();

        // ── JWT Authentication ────────────────────────────────────────
        var jwtSettings = configuration.GetSection("JwtSettings");
        var secretKey = jwtSettings["SecretKey"]
            ?? throw new InvalidOperationException("JWT SecretKey is not configured.");

        services.AddAuthentication(options =>
            {
                options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = jwtSettings["Issuer"] ?? "FMH.API",
                    ValidAudience = jwtSettings["Audience"] ?? "FMH.Clients",
                    IssuerSigningKey = new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(secretKey)),
                    ClockSkew = TimeSpan.Zero
                };
            });

        services.AddAuthorization();

        // ── Services ──────────────────────────────────────────────────
        services.AddScoped<IIdentityService, IdentityService>();
        services.AddScoped<ITokenService, TokenService>();
        services.AddScoped<ICurrentUserService, CurrentUserService>();

        // ── Repositories (Dapper) ─────────────────────────────────────
        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<IContactMessageRepository, ContactMessageRepository>();

        // ── Database Migrator ─────────────────────────────────────────
        services.AddTransient<DatabaseMigrator>();

        // ── Domain Event Dispatcher ───────────────────────────────────
        services.AddScoped<IDomainEventDispatcher, DomainEventDispatcher>();

        // ── Email (MailKit) ───────────────────────────────────────────
        services.Configure<EmailSettings>(
            configuration.GetSection(EmailSettings.SectionName));
        services.AddScoped<IEmailService, EmailService>();

        // ── Background Jobs (Hangfire) ────────────────────────────────
        var connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("DefaultConnection is not configured.");

        services.AddHangfire(config => config
            .SetDataCompatibilityLevel(CompatibilityLevel.Version_180)
            .UseSimpleAssemblyNameTypeSerializer()
            .UseRecommendedSerializerSettings()
            .UseSqlServerStorage(connectionString, new SqlServerStorageOptions
            {
                CommandBatchMaxTimeout = TimeSpan.FromMinutes(5),
                SlidingInvisibilityTimeout = TimeSpan.FromMinutes(5),
                QueuePollInterval = TimeSpan.FromSeconds(15),
                UseRecommendedIsolationLevel = true,
                DisableGlobalLocks = true,
                SchemaName = "HangFire",
                PrepareSchemaIfNecessary = true   // auto-creates Hangfire tables
            }));

        services.AddHangfireServer(options =>
        {
            options.WorkerCount = Environment.ProcessorCount * 2;
        });

        services.AddSingleton<IBackgroundJobService, HangfireBackgroundJobService>();

        return services;
    }
}
