namespace FMH.Infrastructure.Identity;

/// <summary>
/// Internal model representing a user in the Identity system.
/// Mapped directly via Dapper — no EF Core dependency.
/// Mirrors the AspNetUsers table structure.
/// </summary>
public class ApplicationUser
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string UserName { get; set; } = string.Empty;
    public string NormalizedUserName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string NormalizedEmail { get; set; } = string.Empty;
    public bool EmailConfirmed { get; set; }
    public string PasswordHash { get; set; } = string.Empty;
    public string SecurityStamp { get; set; } = Guid.NewGuid().ToString();
    public string ConcurrencyStamp { get; set; } = Guid.NewGuid().ToString();
    public string? PhoneNumber { get; set; }
    public bool PhoneNumberConfirmed { get; set; }
    public bool TwoFactorEnabled { get; set; }
    public DateTimeOffset? LockoutEnd { get; set; }
    public bool LockoutEnabled { get; set; } = true;
    public int AccessFailedCount { get; set; }

    // Custom columns
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;

    // Audit columns
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public string? CreatedBy { get; set; }
    public DateTime? UpdatedAt { get; set; }
    public string? UpdatedBy { get; set; }
    public bool IsDeleted { get; set; }
    public string? DeletedBy { get; set; }

    // ── Column Definitions ───────────────────────────────────────────

    /// <summary>
    /// Strong-typed column name constants for the AspNetUsers table.
    /// </summary>
    public static class Columns
    {
        public const string Id = "Id";
        public const string Email = "Email";
        public const string NormalizedEmail = "NormalizedEmail";
        public const string UserName = "UserName";
        public const string NormalizedUserName = "NormalizedUserName";
        public const string PasswordHash = "PasswordHash";
        public const string SecurityStamp = "SecurityStamp";
        public const string ConcurrencyStamp = "ConcurrencyStamp";
        public const string PhoneNumber = "PhoneNumber";
        public const string PhoneNumberConfirmed = "PhoneNumberConfirmed";
        public const string TwoFactorEnabled = "TwoFactorEnabled";
        public const string LockoutEnd = "LockoutEnd";
        public const string LockoutEnabled = "LockoutEnabled";
        public const string AccessFailedCount = "AccessFailedCount";
        public const string EmailConfirmed = "EmailConfirmed";
        public const string FirstName = "FirstName";
        public const string LastName = "LastName";
        public const string IsActive = "IsActive";
        public const string CreatedAt = "CreatedAt";
        public const string CreatedBy = "CreatedBy";
        public const string UpdatedAt = "UpdatedAt";
        public const string UpdatedBy = "UpdatedBy";
        public const string IsDeleted = "IsDeleted";
        public const string DeletedBy = "DeletedBy";
    }

    /// <summary>
    /// Strong-typed column name constants for the AspNetRoles table.
    /// </summary>
    public static class RoleColumns
    {
        public const string Id = "Id";
        public const string Name = "Name";
        public const string NormalizedName = "NormalizedName";
        public const string ConcurrencyStamp = "ConcurrencyStamp";
    }

    /// <summary>
    /// Strong-typed column name constants for the AspNetUserRoles table.
    /// </summary>
    public static class UserRoleColumns
    {
        public const string UserId = "UserId";
        public const string RoleId = "RoleId";
    }
}
