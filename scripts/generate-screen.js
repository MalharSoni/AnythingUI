#!/usr/bin/env node

/**
 * Screen generator script
 * Run: npm run new:screen
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (query) =>
  new Promise((resolve) => rl.question(query, resolve));

const screenTemplate = (name) => `import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';

export default function ${name}Screen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>${name}</Text>
        <Text style={styles.text}>Add your ${name.toLowerCase()} screen content here</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  text: {
    fontSize: typography.fontSize.body,
    color: colors.text.secondary,
  },
});
`;

async function generateScreen() {
  console.log('\n📱 Screen Generator\n');

  try {
    const name = await question('Screen name (PascalCase, e.g., Settings): ');

    if (!/^[A-Z][a-zA-Z0-9]*$/.test(name)) {
      throw new Error('Screen name must be in PascalCase');
    }

    const route = await question(
      'Route name (lowercase, e.g., settings): '
    );

    console.log('\nScreen types:');
    console.log('1. Tab screen (part of tab navigation)');
    console.log('2. Regular screen (standalone)');
    console.log('3. Modal screen\n');

    const typeChoice = await question('Choose type (1-3): ');

    let screenPath;
    switch (typeChoice) {
      case '1':
        screenPath = path.join(
          process.cwd(),
          'app',
          '(tabs)',
          `${route}.tsx`
        );
        break;
      case '2':
      case '3':
        screenPath = path.join(process.cwd(), 'app', `${route}.tsx`);
        break;
      default:
        throw new Error('Invalid screen type choice');
    }

    if (fs.existsSync(screenPath)) {
      throw new Error(`Screen already exists at ${screenPath}`);
    }

    // Write screen file
    fs.writeFileSync(screenPath, screenTemplate(name));

    console.log(`\n✅ Created screen: ${screenPath}`);

    // Add instructions for tab screens
    if (typeChoice === '1') {
      console.log('\n📝 Next steps for tab screen:');
      console.log('1. Open app/(tabs)/_layout.tsx');
      console.log('2. Add a new Tabs.Screen for your route');
      console.log('3. Import an icon from lucide-react-native');
    }

    // Add instructions for modal screens
    if (typeChoice === '3') {
      console.log('\n📝 Next steps for modal screen:');
      console.log('1. Open app/_layout.tsx');
      console.log(
        `2. Add: <Stack.Screen name="${route}" options={{ presentation: 'modal' }} />`
      );
    }

    console.log('\n✨ Screen generated successfully!\n');
  } catch (error) {
    console.error('\n❌ Generation failed:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

generateScreen();
