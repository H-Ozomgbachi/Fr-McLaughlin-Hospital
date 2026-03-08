using System.Data;

namespace FMH.Application.Common.Interfaces;

/// <summary>
/// Provides database connections for Dapper operations.
/// </summary>
public interface IDbConnectionFactory
{
    IDbConnection CreateConnection();
}
