Import design from Figma or screenshot and set up the design system.

Workflow:
1. Ask the user for the design input:
   - Figma file URL (use Figma MCP to extract)
   - Screenshot from Mobbin or other source

2. Analyze the design and extract:
   - Color palette (primary, secondary, accent, semantic, neutral colors)
   - Typography system (font families, sizes, weights, line heights)
   - Spacing scale (identify the base unit and create a consistent scale)
   - Component styles (buttons, cards, inputs, etc.)
   - Shadows and elevation levels
   - Border radius values
   - Animation patterns
   - Any other design tokens

3. Generate design tokens JSON:
   - Create `/design/design-tokens.json` with structured design tokens
   - Follow Style Dictionary format for easy transformation

4. Update platform-specific files:
   - Update `/constants/colors.ts` with extracted color palette
   - Update `/constants/typography.ts` with font system
   - Update `/constants/spacing.ts` if needed

5. Generate comprehensive style guide:
   - Run the `generate-style-guide` command
   - Ensure all extracted design tokens are documented

6. Save design references:
   - Update `/design/design-references.md` with links to Figma files or screenshots
   - Include any notes about design decisions

The goal is to have a complete, usable design system ready for building components.
