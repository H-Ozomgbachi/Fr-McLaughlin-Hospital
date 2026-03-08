namespace FMH.Domain.Exceptions;

/// <summary>
/// Thrown when an authentication or authorization failure occurs.
/// </summary>
public class ForbiddenException : Exception
{
    public ForbiddenException(string message = "You do not have permission to perform this action.")
        : base(message) { }
}
