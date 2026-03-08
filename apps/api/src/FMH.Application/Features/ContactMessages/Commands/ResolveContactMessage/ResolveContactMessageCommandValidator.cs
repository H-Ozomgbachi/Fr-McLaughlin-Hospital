using FluentValidation;

namespace FMH.Application.Features.ContactMessages.Commands.ResolveContactMessage;

public class ResolveContactMessageCommandValidator : AbstractValidator<ResolveContactMessageCommand>
{
    public ResolveContactMessageCommandValidator()
    {
        RuleFor(x => x.MessageId)
            .NotEmpty().WithMessage("Message ID is required.");

        RuleFor(x => x.ResolutionNotes)
            .NotEmpty().WithMessage("Resolution notes are required.")
            .MaximumLength(2000).WithMessage("Resolution notes must not exceed 2000 characters.");
    }
}
