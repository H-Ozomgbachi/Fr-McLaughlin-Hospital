namespace FMH.Application.Common.Interfaces;

/// <summary>
/// Abstraction for sending emails. Implementation uses MailKit.
/// Consumers and background jobs depend on this — never on MailKit directly.
/// </summary>
public interface IEmailService
{
    /// <summary>
    /// Sends a single email.
    /// </summary>
    Task SendEmailAsync(
        string toEmail,
        string toName,
        string subject,
        string htmlBody,
        string? plainTextBody = null,
        CancellationToken cancellationToken = default);

    /// <summary>
    /// Sends a single email with CC and BCC support.
    /// </summary>
    Task SendEmailAsync(
        string toEmail,
        string toName,
        string subject,
        string htmlBody,
        string? plainTextBody = null,
        IEnumerable<string>? ccRecipients = null,
        IEnumerable<string>? bccRecipients = null,
        CancellationToken cancellationToken = default);
}
