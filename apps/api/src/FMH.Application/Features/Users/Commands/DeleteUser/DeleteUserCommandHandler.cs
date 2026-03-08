using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Domain.Exceptions;
using MediatR;

namespace FMH.Application.Features.Users.Commands.DeleteUser;

public class DeleteUserCommandHandler : IRequestHandler<DeleteUserCommand, BaseResponse<bool>>
{
    private readonly IIdentityService _identityService;

    public DeleteUserCommandHandler(IIdentityService identityService)
    {
        _identityService = identityService;
    }

    public async Task<BaseResponse<bool>> Handle(
        DeleteUserCommand request, CancellationToken cancellationToken)
    {
        var user = await _identityService.GetUserByIdAsync(request.UserId);
        if (user == null)
            throw new NotFoundException("User", request.UserId);

        var succeeded = await _identityService.DeleteUserAsync(request.UserId);
        if (!succeeded)
            return BaseResponse<bool>.FailureResult("Failed to delete user.");

        return BaseResponse<bool>.SuccessResult(true, "User deleted successfully.");
    }
}
