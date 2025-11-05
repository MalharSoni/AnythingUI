#!/usr/bin/env node

/**
 * Component generator script
 * Run: npm run new:component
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

const componentTemplate = (name) => `import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { spacing } from '@/constants/spacing';

interface ${name}Props {
  style?: ViewStyle;
  // Add more props here
}

export function ${name}({ style }: ${name}Props) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.text}>${name} Component</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
  },
  text: {
    fontSize: typography.fontSize.body,
    color: colors.text.primary,
  },
});
`;

async function generateComponent() {
  console.log('\n📦 Component Generator\n');

  try {
    const name = await question('Component name (PascalCase): ');

    if (!/^[A-Z][a-zA-Z0-9]*$/.test(name)) {
      throw new Error('Component name must be in PascalCase (e.g., MyComponent)');
    }

    console.log('\nComponent types:');
    console.log('1. ui - Reusable UI component');
    console.log('2. layout - Layout component');
    console.log('3. feature - Feature-specific component\n');

    const typeChoice = await question('Choose type (1-3): ');
    const typeMap = {
      '1': 'ui',
      '2': 'layout',
      '3': 'features',
    };

    const type = typeMap[typeChoice];
    if (!type) {
      throw new Error('Invalid type choice');
    }

    let componentDir = path.join(process.cwd(), 'components', type);

    // For feature components, ask for feature name
    if (type === 'features') {
      const featureName = await question('Feature name (e.g., auth, profile): ');
      componentDir = path.join(componentDir, featureName);
    }

    // Create directory if it doesn't exist
    fs.mkdirSync(componentDir, { recursive: true });

    const componentPath = path.join(componentDir, `${name}.tsx`);

    if (fs.existsSync(componentPath)) {
      throw new Error(`Component ${name} already exists at ${componentPath}`);
    }

    // Write component file
    fs.writeFileSync(componentPath, componentTemplate(name));

    console.log(`\n✅ Created component: ${componentPath}`);

    // Update index.ts if it's a ui or layout component
    if (type === 'ui' || type === 'layout') {
      const indexPath = path.join(componentDir, 'index.ts');
      let indexContent = '';

      if (fs.existsSync(indexPath)) {
        indexContent = fs.readFileSync(indexPath, 'utf8');
      }

      if (!indexContent.includes(`export { ${name} }`)) {
        indexContent += `export { ${name} } from './${name}';\n`;
        fs.writeFileSync(indexPath, indexContent);
        console.log(`✅ Updated ${indexPath}`);
      }
    }

    console.log('\n✨ Component generated successfully!\n');
  } catch (error) {
    console.error('\n❌ Generation failed:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

generateComponent();
