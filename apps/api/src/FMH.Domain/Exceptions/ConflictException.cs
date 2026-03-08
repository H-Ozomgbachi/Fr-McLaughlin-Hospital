namespace FMH.Domain.Exceptions;

/// <summary>
/// Thrown when a duplicate/conflict is detected.
/// </summary>
public class ConflictException : Exception
{
    public ConflictException(string message) : base(message) { }
}
