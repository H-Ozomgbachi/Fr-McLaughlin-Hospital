using System.Text;
using FMH.Application.Common.Interfaces;
using FMH.Domain.Repositories;
using FMH.Infrastructure.Identity;
using FMH.Infrastructure.Persistence;
using FMH.Infrastructure.Persistence.Repositories;
using FMH.Infrastructure.Services;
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

        return services;
    }
}
