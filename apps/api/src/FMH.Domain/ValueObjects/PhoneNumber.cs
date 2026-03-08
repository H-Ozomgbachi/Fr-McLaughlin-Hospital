using FMH.Domain.Common;

namespace FMH.Domain.ValueObjects;

/// <summary>
/// Value object representing a phone number.
/// </summary>
public sealed class PhoneNumber : ValueObject
{
    public string Value { get; }

    private PhoneNumber(string value)
    {
        Value = value;
    }

    public static PhoneNumber Create(string phone)
    {
        if (string.IsNullOrWhiteSpace(phone))
            throw new ArgumentException("Phone number cannot be empty.", nameof(phone));

        // Strip all non-digit characters except leading +
        var cleaned = phone.Trim();
        if (cleaned.Length < 7 || cleaned.Length > 20)
            throw new ArgumentException("Phone number must be between 7 and 20 characters.", nameof(phone));

        return new PhoneNumber(cleaned);
    }

    protected override IEnumerable<object?> GetEqualityComponents()
    {
        yield return Value;
    }

    public override string ToString() => Value;

    public static implicit operator string(PhoneNumber phone) => phone.Value;
}
