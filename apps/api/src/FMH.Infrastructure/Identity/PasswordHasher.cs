namespace FMH.Infrastructure.Identity;

/// <summary>
/// Production-ready password hashing using BCrypt.
/// BCrypt automatically handles salting, work factor, and timing-safe comparison.
/// </summary>
public static class PasswordHasher
{
    // Work factor of 12 = ~250ms per hash on modern hardware.
    // Increase for higher security, decrease for faster dev/test cycles.
    private const int WorkFactor = 12;

    /// <summary>
    /// Hash a plaintext password using BCrypt.
    /// </summary>
    public static string HashPassword(string password)
    {
        return BCrypt.Net.BCrypt.HashPassword(password, workFactor: WorkFactor);
    }

    /// <summary>
    /// Verify a plaintext password against a BCrypt hash.
    /// Uses constant-time comparison internally to prevent timing attacks.
    /// </summary>
    public static bool VerifyPassword(string password, string passwordHash)
    {
        try
        {
            return BCrypt.Net.BCrypt.Verify(password, passwordHash);
        }
        catch
        {
            return false;
        }
    }

    /// <summary>
    /// Check whether a hash needs to be re-hashed (e.g., if work factor was upgraded).
    /// </summary>
    public static bool NeedsRehash(string passwordHash)
    {
        try
        {
            return !passwordHash.StartsWith($"$2a$") && !passwordHash.StartsWith($"$2b$");
        }
        catch
        {
            return true;
        }
    }
}
