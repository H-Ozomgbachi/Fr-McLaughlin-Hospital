using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Domain.Enums;
using FMH.Domain.Exceptions;
using MediatR;

namespace FMH.Application.Features.Users.Commands.CreateUser;

public class CreateUserCommandHandler : IRequestHandler<CreateUserCommand, BaseResponse<string>>
{
    private readonly IIdentityService _identityService;

    public CreateUserCommandHandler(IIdentityService identityService)
    {
        _identityService = identityService;
    }

    public async Task<BaseResponse<string>> Handle(
        CreateUserCommand request, CancellationToken cancellationToken)
    {
        // Check for duplicate email
        var isUnique = await _identityService.IsEmailUniqueAsync(request.Email);
        if (!isUnique)
            throw new ConflictException($"A user with email '{request.Email}' already exists.");

        // Create the user via Identity
        var (succeeded, userId) = await _identityService.CreateUserAsync(
            request.Email, request.Password, request.FirstName, request.LastName);

        if (!succeeded)
            return BaseResponse<string>.FailureResult("Failed to create user.");

        // Assign roles
        var roles = request.Roles ?? new List<string> { AppRoles.Patient };
        foreach (var role in roles)
        {
            await _identityService.AddToRoleAsync(userId, role);
        }

        return BaseResponse<string>.SuccessResult(userId, "User created successfully.");
    }
}
