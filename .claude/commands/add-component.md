Add a new UI component following the design system.

Steps:
1. Ask for component details:
   - Component name (PascalCase, e.g., "CustomButton", "ProfileCard")
   - Component type (ui / layout / feature-specific)
   - Brief description of what it does
   - Any specific design requirements

2. Determine component location:
   - UI components (reusable): `components/ui/[ComponentName].tsx`
   - Layout components: `components/layout/[ComponentName].tsx`
   - Feature-specific: `components/features/[feature-name]/[ComponentName].tsx`

3. Create the component file:
   - Use TypeScript with proper prop types interface
   - Import design tokens from constants (colors, typography, spacing)
   - Use StyleSheet.create() for styles
   - Support common props: style, onPress (if interactive), disabled, etc.
   - Include JSDoc comments for complex props

4. Follow design system guidelines:
   - Reference `/design/style-guide.md` for styling rules
   - Use design tokens instead of hardcoded values
   - Maintain consistent spacing, colors, typography
   - Support both light and dark themes if applicable
   - Follow accessibility best practices (WCAG AA)

5. Export the component:
   - Add named export in the component file
   - Update the appropriate index.ts file for clean imports

6. Consider variants and states:
   - Different sizes (small, medium, large)
   - Different variants (primary, secondary, etc.)
   - Different states (default, hover/active, disabled, loading)

Example structure:
```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '@/constants';

interface ComponentNameProps {
  // Props here
}

export function ComponentName({ }: ComponentNameProps) {
  return (
    <View style={styles.container}>
      {/* Component content */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // Use design tokens
  },
});
```

Reference:
- Existing components in `components/ui/` for patterns
- Design system: `/design/style-guide.md`
