using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Application.Features.Auth.DTOs;
using FMH.Domain.Exceptions;
using MediatR;

namespace FMH.Application.Features.Auth.Queries.GetCurrentUser;

public record GetCurrentUserQuery : IRequest<BaseResponse<AuthUserDto>>;

public class GetCurrentUserQueryHandler : IRequestHandler<GetCurrentUserQuery, BaseResponse<AuthUserDto>>
{
    private readonly ICurrentUserService _currentUser;
    private readonly IUserRepository _userRepository;
    private readonly IIdentityService _identityService;

    public GetCurrentUserQueryHandler(
        ICurrentUserService currentUser,
        IUserRepository userRepository,
        IIdentityService identityService)
    {
        _currentUser = currentUser;
        _userRepository = userRepository;
        _identityService = identityService;
    }

    public async Task<BaseResponse<AuthUserDto>> Handle(
        GetCurrentUserQuery request, CancellationToken cancellationToken)
    {
        var userId = _currentUser.UserId;
        if (string.IsNullOrEmpty(userId))
            throw new ForbiddenException("User is not authenticated.");

        var user = await _userRepository.GetByIdAsync(userId, cancellationToken);
        if (user == null)
            throw new NotFoundException("User", userId);

        var roles = await _identityService.GetUserRolesAsync(userId);

        var result = new AuthUserDto(user.Id, user.Email, user.FirstName, user.LastName, roles);
        return BaseResponse<AuthUserDto>.SuccessResult(result);
    }
}
