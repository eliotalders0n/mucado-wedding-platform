# Invitation Card Design Rules

## Baseline Source
Use [ModernDesign.js](/Users/pukuta/Documents/Kamba/KAMBA_WEDDING_DESIGNER/kamba-weddings/src/components/invitations/ModernDesign.js) as the sizing baseline for all new invitation cards.

The shared renderer in [WeddingInvitation.js](/Users/pukuta/Documents/Kamba/KAMBA_WEDDING_DESIGNER/kamba-weddings/src/components/WeddingInvitation.js) normalizes every design into these frames:

- Preview frame: `280 x 392px`
- Live frame: `360 x 504px`
- Required aspect ratio: `5:7`

New designs should fit this ratio naturally and should not depend on aggressive downscaling to look correct.

## Required Outer Dimensions
- Every invitation card must use fixed authored dimensions
- Card width target: `320px` base, `360px` small screens, `400px` desktop
- Card height target: `448px` base, `504px` small screens, `560px` desktop
- Keep the natural authored card fixed at the `5:7` ratio instead of letting content determine width or height
- Do not use content-sized layouts such as `w="full"` on the authored card without an explicit matching width
- Keep the natural authored card close to `400 x 560px` maximum
- Avoid building poster-like layouts taller than the `5:7` ratio
- Do not exceed the baseline outer width used in `ModernDesign`

## Required Internal Spacing
- Card body padding: `20px` base, `24px` desktop
  Source: `p={{ base: 5, md: 6 }}`
- Main vertical section gap: `24px` base, `32px` desktop
  Source: `spacing={{ base: 6, md: 8 }}`
- Keep decorative accents thin and shallow
  Example: Modern top bar is only `4px` high

## Content Density Rules
- Limit the card to 4-5 major vertical sections:
  names, invitation line, date/time, venue, optional RSVP
- Keep body copy short enough to fit in 1-2 lines per block
- Avoid stacking too many ornamental bands, headers, dividers, and footer groups
- RSVP is optional and must not cause the card to become visibly taller than the baseline

## Typography Rules
- Names are the largest element and should dominate the card
- Supporting text should be lighter and smaller than names by at least two size steps
- Prefer clean type hierarchy over extra decorative content
- If a design needs heavy ornament, reduce text block count to compensate

## Validation Checklist
Before shipping a new invitation design:

1. Confirm it looks balanced at `360 x 504px`.
2. Confirm preview mode at `280 x 392px` still shows the full composition.
3. Confirm no important content is clipped when rendered in the shared frame.
4. Confirm the design feels like an invitation card, not a flyer or poster.
5. If the card looks tall, remove content before shrinking text further.
