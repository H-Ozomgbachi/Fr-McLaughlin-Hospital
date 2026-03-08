using FMH.Application.Common.Interfaces;
using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using MimeKit;

namespace FMH.Infrastructure.Email;

/// <summary>
/// Production-ready email service using MailKit + MimeKit.
/// Supports HTML/plain-text, CC/BCC, and a dev-mode that only logs.
/// </summary>
public sealed class EmailService : IEmailService
{
    private readonly EmailSettings _settings;
    private readonly ILogger<EmailService> _logger;

    public EmailService(IOptions<EmailSettings> options, ILogger<EmailService> logger)
    {
        _settings = options.Value;
        _logger = logger;
    }

    public Task SendEmailAsync(
        string toEmail,
        string toName,
        string subject,
        string htmlBody,
        string? plainTextBody = null,
        CancellationToken cancellationToken = default)
    {
        return SendEmailAsync(toEmail, toName, subject, htmlBody, plainTextBody, null, null, cancellationToken);
    }

    public async Task SendEmailAsync(
        string toEmail,
        string toName,
        string subject,
        string htmlBody,
        string? plainTextBody = null,
        IEnumerable<string>? ccRecipients = null,
        IEnumerable<string>? bccRecipients = null,
        CancellationToken cancellationToken = default)
    {
        var message = new MimeMessage();

        // From
        message.From.Add(new MailboxAddress(_settings.SenderName, _settings.SenderEmail));

        // To
        message.To.Add(new MailboxAddress(toName, toEmail));

        // CC
        if (ccRecipients is not null)
        {
            foreach (var cc in ccRecipients)
                message.Cc.Add(MailboxAddress.Parse(cc));
        }

        // BCC
        if (bccRecipients is not null)
        {
            foreach (var bcc in bccRecipients)
                message.Bcc.Add(MailboxAddress.Parse(bcc));
        }

        message.Subject = subject;

        // Body — prefer multipart/alternative so both HTML and plain-text are available
        var bodyBuilder = new BodyBuilder
        {
            HtmlBody = htmlBody,
            TextBody = plainTextBody ?? StripHtml(htmlBody)
        };

        message.Body = bodyBuilder.ToMessageBody();

        // Dev mode — log only, don't send
        if (!_settings.EnableSending)
        {
            _logger.LogInformation(
                "Email sending disabled. Would have sent to {To}: {Subject}",
                toEmail, subject);
            return;
        }

        try
        {
            using var client = new SmtpClient();

            var secureSocketOption = _settings.UseSsl
                ? SecureSocketOptions.SslOnConnect
                : SecureSocketOptions.StartTls;

            await client.ConnectAsync(
                _settings.SmtpHost,
                _settings.SmtpPort,
                secureSocketOption,
                cancellationToken);

            if (!string.IsNullOrWhiteSpace(_settings.SmtpUser))
            {
                await client.AuthenticateAsync(
                    _settings.SmtpUser,
                    _settings.SmtpPassword,
                    cancellationToken);
            }

            await client.SendAsync(message, cancellationToken);
            await client.DisconnectAsync(true, cancellationToken);

            _logger.LogInformation("Email sent to {To}: {Subject}", toEmail, subject);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send email to {To}: {Subject}", toEmail, subject);
            throw;
        }
    }

    /// <summary>
    /// Quick-and-dirty HTML tag stripping for the plain-text fallback.
    /// </summary>
    private static string StripHtml(string html)
    {
        return System.Text.RegularExpressions.Regex
            .Replace(html, "<[^>]+>", string.Empty)
            .Trim();
    }
}
