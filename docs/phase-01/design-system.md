# Design system

[design-tokens.json](design-tokens.json) is the design source. [tokens.css](../../design/phase-01/tokens.css) exposes matching custom properties. The static audit compares every token value. Keep names stable during the Tailwind translation.

| Role | Contract |
| --- | --- |
| Body and reading | System-native sans, regular 1rem body at 1.55 leading, 69ch prose maximum. Headlines use fluid 2.5–4.9rem and section headings 1.85–3.35rem. Product titles use tighter tracking and 600–700 weight. Captions use .85rem. Prices and counts use tabular numbers. |
| Composition | Bounded 1376px container, 16–80px fluid gutters. Use conceptual 4/8/12-column grids for mobile/tablet/desktop. The desktop hero allocates roughly five and seven columns. Avoid stretching single-column narratives on wide displays. |
| Rhythm | Scale 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128px. Use 8–12px between controls, 16–32px within content and fluid 32–76px section separation. Twenty-four-pixel product and editorial corners, 10px fields, pill actions. |
| Structure | White page and raised surfaces, subtle gray grouped panels, decorative hairlines, more prominent field boundaries. Dialogs use a dimmed backdrop and a light surface. Sticky header layer 10. Native modal top layer takes precedence. |
| Actions | Accent, hover and active fills pair with white type. Ghost actions use dark text. Disabled controls remain identifiable and native-disabled. Links underline outside button and navigation contexts. Focus ring uses a 3px outline with 3px offset. |
| Messages | Informational indigo, positive green, warning amber and error crimson each pair text with a tinted surface. Use literal labels such as Denied, Deleted or SIMULATED. Field errors identify the correction. |
| Motion | Limit transitions to 220ms color feedback. Reduced-motion mode disables transitions, animation and smooth scrolling. Loading placeholders are static. |
| Artwork | Product finishes and soft stage tints belong to the artwork palette. Status text uses semantic UI colors. Subtle shadows separate the hero illustration from its stage. |

The darker accent and secondary text refine the suggested token defaults for readable small text on tinted surfaces. Exact computed contrast ratios for thirteen pairings are in [static-checks.json](evidence/static-checks.json).
