namespace FMH.Domain.Persistence;

/// <summary>
/// Central registry of all SQL table names used in the application.
/// Eliminates raw string table names throughout repositories — all table references
/// MUST go through this class for compile-time safety and refactorability.
/// </summary>
public static class TableRegistry
{
    // ── ASP.NET Identity Tables ──────────────────────────────────────
    public const string Users = "AspNetUsers";
    public const string Roles = "AspNetRoles";
    public const string UserRoles = "AspNetUserRoles";
    public const string UserClaims = "AspNetUserClaims";
    public const string UserLogins = "AspNetUserLogins";
    public const string UserTokens = "AspNetUserTokens";
    public const string RoleClaims = "AspNetRoleClaims";

    // ── Application Tables ───────────────────────────────────────────
    public const string ContactMessages = "ContactMessages";
}
