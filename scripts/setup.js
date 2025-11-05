#!/usr/bin/env node

/**
 * Interactive setup script for AnythingUI template
 * Run: npm run setup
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

async function setup() {
  console.log('\n🚀 Welcome to AnythingUI Template Setup!\n');

  try {
    // Get project details
    const projectName = await question('Project name: ');
    const slug = projectName
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
    const description = await question('Project description: ');
    const author = await question('Author name: ');

    console.log('\n📦 Updating configuration files...\n');

    // Update package.json
    const packagePath = path.join(process.cwd(), 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    packageJson.name = slug;
    packageJson.description = description;
    packageJson.author = author;
    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));
    console.log('✅ Updated package.json');

    // Update app.json
    const appPath = path.join(process.cwd(), 'app.json');
    const appJson = JSON.parse(fs.readFileSync(appPath, 'utf8'));
    appJson.expo.name = projectName;
    appJson.expo.slug = slug;
    fs.writeFileSync(appPath, JSON.stringify(appJson, null, 2));
    console.log('✅ Updated app.json');

    // Copy .env.example to .env
    const envExample = path.join(process.cwd(), '.env.example');
    const envPath = path.join(process.cwd(), '.env');
    if (fs.existsSync(envExample) && !fs.existsSync(envPath)) {
      fs.copyFileSync(envExample, envPath);
      console.log('✅ Created .env file');
    }

    // Update design references
    const designRefsPath = path.join(
      process.cwd(),
      'design',
      'design-references.md'
    );
    let designRefs = fs.readFileSync(designRefsPath, 'utf8');
    designRefs = designRefs.replace(
      /\*\*Last Updated:\*\* \[Date\]/,
      `**Last Updated:** ${new Date().toISOString().split('T')[0]}`
    );
    fs.writeFileSync(designRefsPath, designRefs);

    console.log('\n✨ Setup complete!\n');
    console.log('Next steps:');
    console.log('1. Edit .env with your API keys and secrets');
    console.log('2. Run: npm install (or bun install)');
    console.log('3. Run: npm start');
    console.log('4. Import your design: Use /import-design command in Claude Code');
    console.log('5. Generate style guide: Use /generate-style-guide command\n');
  } catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

setup();
