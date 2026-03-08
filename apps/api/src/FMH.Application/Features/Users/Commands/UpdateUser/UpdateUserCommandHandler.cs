using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Domain.Exceptions;
using MediatR;

namespace FMH.Application.Features.Users.Commands.UpdateUser;

public class UpdateUserCommandHandler : IRequestHandler<UpdateUserCommand, BaseResponse<string>>
{
    private readonly IIdentityService _identityService;

    public UpdateUserCommandHandler(IIdentityService identityService)
    {
        _identityService = identityService;
    }

    public async Task<BaseResponse<string>> Handle(
        UpdateUserCommand request, CancellationToken cancellationToken)
    {
        var user = await _identityService.GetUserByIdAsync(request.UserId);
        if (user == null)
            throw new NotFoundException("User", request.UserId);

        // Check if email changed and ensure uniqueness
        if (!string.Equals(user.Email, request.Email, StringComparison.OrdinalIgnoreCase))
        {
            var isUnique = await _identityService.IsEmailUniqueAsync(request.Email);
            if (!isUnique)
                throw new ConflictException($"A user with email '{request.Email}' already exists.");
        }

        var succeeded = await _identityService.UpdateUserAsync(
            request.UserId, request.Email, request.FirstName, request.LastName);

        if (!succeeded)
            return BaseResponse<string>.FailureResult("Failed to update user.");

        // Update roles if provided
        if (request.Roles is { Count: > 0 })
        {
            await _identityService.UpdateRolesAsync(request.UserId, request.Roles);
        }

        return BaseResponse<string>.SuccessResult(request.UserId, "User updated successfully.");
    }
}
