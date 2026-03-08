namespace FMH.Domain.Enums;

public static class AppRoles
{
    public const string SuperAdmin = "SuperAdmin";
    public const string Admin = "Admin";
    public const string Doctor = "Doctor";
    public const string Nurse = "Nurse";
    public const string Staff = "Staff";
    public const string Patient = "Patient";

    public static readonly string[] All = { SuperAdmin, Admin, Doctor, Nurse, Staff, Patient };
}
