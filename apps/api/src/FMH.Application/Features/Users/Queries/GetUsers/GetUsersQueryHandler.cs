using FMH.Application.Common.Interfaces;
using FMH.Application.Common.Models;
using FMH.Application.Features.Users.DTOs;
using MediatR;

namespace FMH.Application.Features.Users.Queries.GetUsers;

public class GetUsersQueryHandler : IRequestHandler<GetUsersQuery, BaseResponse<PaginatedList<UserSummaryDto>>>
{
    private readonly IUserRepository _userRepository;

    public GetUsersQueryHandler(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<BaseResponse<PaginatedList<UserSummaryDto>>> Handle(
        GetUsersQuery request, CancellationToken cancellationToken)
    {
        var result = await _userRepository.GetAllAsync(
            request.PageNumber,
            request.PageSize,
            request.SearchTerm,
            request.SortBy,
            request.SortDirection,
            cancellationToken);

        return BaseResponse<PaginatedList<UserSummaryDto>>.SuccessResult(result);
    }
}
