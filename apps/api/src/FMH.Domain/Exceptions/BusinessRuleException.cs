namespace FMH.Domain.Exceptions;

/// <summary>
/// Thrown when a business rule is violated.
/// </summary>
public class BusinessRuleException : Exception
{
    public BusinessRuleException(string message) : base(message) { }
}
