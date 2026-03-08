namespace FMH.Infrastructure.Email;

/// <summary>
/// Strongly-typed SMTP settings bound from appsettings "EmailSettings" section.
/// </summary>
public sealed class EmailSettings
{
    public const string SectionName = "EmailSettings";

    /// <summary>SMTP server host (e.g. smtp.gmail.com)</summary>
    public string SmtpHost { get; set; } = string.Empty;

    /// <summary>SMTP server port (587 for STARTTLS, 465 for SSL)</summary>
    public int SmtpPort { get; set; } = 587;

    /// <summary>SMTP username / login</summary>
    public string SmtpUser { get; set; } = string.Empty;

    /// <summary>SMTP password or app-specific password</summary>
    public string SmtpPassword { get; set; } = string.Empty;

    /// <summary>The sender display name shown in emails</summary>
    public string SenderName { get; set; } = "Fr. McLaughlin Hospital";

    /// <summary>The sender email address (From header)</summary>
    public string SenderEmail { get; set; } = "noreply@frmclaughlinhospital.org";

    /// <summary>Whether to use SSL/TLS (true for port 465, false for 587 STARTTLS)</summary>
    public bool UseSsl { get; set; } = false;

    /// <summary>Enable sending emails. When false, emails are only logged (dev mode).</summary>
    public bool EnableSending { get; set; } = true;
}
