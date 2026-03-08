using FMH.Application.Common.Models;
using FMH.Application.Features.ContactMessages.DTOs;
using MediatR;

namespace FMH.Application.Features.ContactMessages.Queries.GetContactMessageById;

/// <summary>
/// Query to retrieve a single contact message by ID.
/// </summary>
public record GetContactMessageByIdQuery(Guid Id) : IRequest<BaseResponse<ContactMessageDto>>;
