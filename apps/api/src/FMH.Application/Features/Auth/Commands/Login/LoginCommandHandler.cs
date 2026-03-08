using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Application.Features.Auth.DTOs;
using FMH.Domain.Exceptions;
using MediatR;

namespace FMH.Application.Features.Auth.Commands.Login;

public class LoginCommandHandler : IRequestHandler<LoginCommand, BaseResponse<AuthTokenDto>>
{
    private readonly IIdentityService _identityService;
    private readonly ITokenService _tokenService;

    public LoginCommandHandler(IIdentityService identityService, ITokenService tokenService)
    {
        _identityService = identityService;
        _tokenService = tokenService;
    }

    public async Task<BaseResponse<AuthTokenDto>> Handle(
        LoginCommand request, CancellationToken cancellationToken)
    {
        var valid = await _identityService.ValidateCredentialsAsync(request.Email, request.Password);
        if (!valid)
            return BaseResponse<AuthTokenDto>.FailureResult("Invalid email or password.");

        var userId = await _identityService.GetUserIdByEmailAsync(request.Email);
        if (userId == null)
            return BaseResponse<AuthTokenDto>.FailureResult("User not found.");

        var roles = await _identityService.GetUserRolesAsync(userId);
        var (accessToken, refreshToken, expiresAt) =
            await _tokenService.GenerateTokensAsync(userId, request.Email, roles);

        var result = new AuthTokenDto(accessToken, refreshToken, expiresAt);
        return BaseResponse<AuthTokenDto>.SuccessResult(result, "Login successful.");
    }
}
