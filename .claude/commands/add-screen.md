Add a new screen to the app with proper routing.

Steps:
1. Ask for screen details:
   - Screen name (e.g., "Settings", "Profile Edit")
   - Route path (e.g., "settings", "profile/edit")
   - Should it be in tabs or separate? (tab screen vs modal vs regular screen)
   - Brief description of the screen's purpose

2. Create the screen file:
   - For tab screens: `app/(tabs)/[route-name].tsx`
   - For modal screens: `app/[route-name].tsx` (update _layout.tsx for modal presentation)
   - For nested screens: `app/[parent]/[route-name].tsx`

3. Use the standard screen template:
   - Import SafeAreaView from react-native-safe-area-context
   - Import design system constants (colors, typography, spacing)
   - Use StyleSheet for styling
   - Include proper TypeScript types
   - Follow the existing screen structure pattern

4. Update navigation (if needed):
   - Add to tab navigator if it's a new tab
   - Update Stack.Screen configuration in _layout.tsx
   - Add navigation types if using TypeScript

5. Create any screen-specific components:
   - Place in `components/features/[screen-name]/`
   - Follow component naming conventions

Reference:
- Existing screens in `app/(tabs)/` for examples
- Design system: `/design/style-guide.md`
- Design tokens: `/constants/`
