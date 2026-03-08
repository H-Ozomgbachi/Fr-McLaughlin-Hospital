using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Application.Features.Users.DTOs;
using FMH.Domain.Exceptions;
using MediatR;

namespace FMH.Application.Features.Users.Queries.GetUserById;

public class GetUserByIdQueryHandler : IRequestHandler<GetUserByIdQuery, BaseResponse<UserDto>>
{
    private readonly IUserRepository _userRepository;
    private readonly IIdentityService _identityService;

    public GetUserByIdQueryHandler(
        IUserRepository userRepository,
        IIdentityService identityService)
    {
        _userRepository = userRepository;
        _identityService = identityService;
    }

    public async Task<BaseResponse<UserDto>> Handle(
        GetUserByIdQuery request, CancellationToken cancellationToken)
    {
        var user = await _userRepository.GetByIdAsync(request.Id, cancellationToken);

        if (user is null)
            throw new NotFoundException("User", request.Id);

        // Enrich with roles from Identity
        var roles = await _identityService.GetUserRolesAsync(request.Id);
        user = user with { Roles = roles.ToList() };

        return BaseResponse<UserDto>.SuccessResult(user);
    }
}
