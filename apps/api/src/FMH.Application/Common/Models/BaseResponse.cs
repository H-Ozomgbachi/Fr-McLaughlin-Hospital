using System.Net;

namespace FMH.Application.Common.Models;

/// <summary>
/// Standardized API response wrapper used throughout the application.
/// </summary>
public class BaseResponse<T>
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public T? Data { get; set; }
    public List<string> Errors { get; set; } = new();
    public string Timestamp { get; set; } = DateTime.UtcNow.ToString("O");

    public static BaseResponse<T> SuccessResult(T data, string message = "Request completed successfully.")
    {
        return new BaseResponse<T>
        {
            Success = true,
            Message = message,
            Data = data
        };
    }

    public static BaseResponse<T> FailureResult(string message, List<string>? errors = null)
    {
        return new BaseResponse<T>
        {
            Success = false,
            Message = message,
            Errors = errors ?? new List<string>()
        };
    }
}

/// <summary>
/// Non-generic version for responses without data payload.
/// </summary>
public class BaseResponse : BaseResponse<object>
{
    public static BaseResponse SuccessResult(string message = "Request completed successfully.")
    {
        return new BaseResponse
        {
            Success = true,
            Message = message
        };
    }

    public new static BaseResponse FailureResult(string message, List<string>? errors = null)
    {
        return new BaseResponse
        {
            Success = false,
            Message = message,
            Errors = errors ?? new List<string>()
        };
    }
}
