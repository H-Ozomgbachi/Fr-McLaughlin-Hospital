using FMH.Application.Common.Models;
using FMH.Application.Features.ContactMessages.Commands.ResolveContactMessage;
using FMH.Application.Features.ContactMessages.Commands.SubmitContactMessage;
using FMH.Application.Features.ContactMessages.DTOs;
using FMH.Application.Features.ContactMessages.Queries.GetContactMessageById;
using FMH.Application.Features.ContactMessages.Queries.GetContactMessages;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FMH.API.Controllers;

[ApiController]
[Route("api/contact-messages")]
public class ContactMessagesController : ControllerBase
{
    private readonly IMediator _mediator;

    public ContactMessagesController(IMediator mediator)
    {
        _mediator = mediator;
    }

    /// <summary>
    /// Submit a contact message (public — no authentication required).
    /// </summary>
    [HttpPost]
    [AllowAnonymous]
    [ProducesResponseType(typeof(BaseResponse<Guid>), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Submit([FromBody] SubmitContactMessageCommand command)
    {
        var result = await _mediator.Send(command);
        if (!result.Success)
            return BadRequest(result);
        return CreatedAtAction(nameof(GetById), new { id = result.Data }, result);
    }

    /// <summary>
    /// Get all contact messages (admin only, paginated).
    /// </summary>
    [HttpGet]
    [Authorize(Roles = "SuperAdmin,Admin")]
    [ProducesResponseType(typeof(BaseResponse<PaginatedList<ContactMessageSummaryDto>>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll(
        [FromQuery] int pageNumber = 1,
        [FromQuery] int pageSize = 10,
        [FromQuery] string? statusFilter = null,
        [FromQuery] string? searchTerm = null)
    {
        var query = new GetContactMessagesQuery
        {
            PageNumber = pageNumber,
            PageSize = pageSize,
            StatusFilter = statusFilter,
            SearchTerm = searchTerm
        };
        var result = await _mediator.Send(query);
        return Ok(result);
    }

    /// <summary>
    /// Get a contact message by ID (admin only).
    /// </summary>
    [HttpGet("{id:guid}")]
    [Authorize(Roles = "SuperAdmin,Admin")]
    [ProducesResponseType(typeof(BaseResponse<ContactMessageDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _mediator.Send(new GetContactMessageByIdQuery(id));
        return Ok(result);
    }

    /// <summary>
    /// Resolve a contact message with notes (admin only).
    /// </summary>
    [HttpPut("{id:guid}/resolve")]
    [Authorize(Roles = "SuperAdmin,Admin")]
    [ProducesResponseType(typeof(BaseResponse<bool>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Resolve(Guid id, [FromBody] ResolveContactMessageRequest request)
    {
        var command = new ResolveContactMessageCommand(id, request.ResolutionNotes);
        var result = await _mediator.Send(command);
        return Ok(result);
    }
}

/// <summary>
/// Request body for resolving a contact message.
/// </summary>
public record ResolveContactMessageRequest(string ResolutionNotes);
