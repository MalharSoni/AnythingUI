# Setup Guide

Quick start guide for the AnythingUI template.

## Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **bun** package manager
- **Git** ([Download](https://git-scm.com/))
- **Expo CLI** (will be installed automatically)
- **Claude Code** or **Cursor** (optional, for AI features)

### For Mobile Development

- **iOS:** macOS with Xcode installed
- **Android:** Android Studio with Android SDK
- **Alternative:** Use Expo Go app on your phone

## Installation Steps

### 1. Create New Project from Template

#### Option A: Use GitHub Template

1. Click "Use this template" button on GitHub
2. Create your new repository
3. Clone it locally:

```bash
git clone https://github.com/[your-username]/[your-repo-name]
cd [your-repo-name]
```

#### Option B: Clone Directly

```bash
git clone https://github.com/[original-repo]/AnythingUI my-app
cd my-app
rm -rf .git  # Remove template git history
git init     # Initialize new git repo
```

### 2. Run Interactive Setup

```bash
npm run setup
# or with bun
bun run setup
```

This will prompt you for:
- Project name
- Project description
- Author name

And will automatically:
- Update `package.json`
- Update `app.json` (Expo config)
- Create `.env` file from `.env.example`

### 3. Install Dependencies

```bash
npm install
# or
bun install
```

This might take a few minutes on first install.

### 4. Configure Environment Variables

Edit `.env` file:

```env
# Supabase (if using)
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Figma (for MCP integration)
FIGMA_ACCESS_TOKEN=your-figma-personal-access-token
```

#### Getting Supabase Keys:
1. Go to [supabase.com](https://supabase.com)
2. Create a project
3. Go to Settings > API
4. Copy URL and anon public key

#### Getting Figma Token:
1. Go to Figma Settings > Personal Access Tokens
2. Generate new token
3. Copy and paste in `.env`

### 5. Start Development Server

```bash
npm start
```

This will:
- Start the Expo dev server
- Show QR code in terminal
- Open Expo DevTools in browser

### 6. Run on Device/Simulator

#### On Your Phone (Easiest)

1. Install [Expo Go](https://expo.dev/client) app
2. Scan QR code from terminal
3. App will load on your phone

#### iOS Simulator (macOS only)

```bash
npm run ios
```

#### Android Emulator

```bash
npm run android
```

Make sure Android emulator is running first.

## MCP Server Setup (For Claude Code)

### 1. Configure Figma MCP

The template includes `.claude/claude.json` with Figma MCP pre-configured.

To use it:

1. Add your Figma token to `.env`
2. Restart Claude Code
3. The Figma MCP will be available

### 2. Verify MCP is Working

In Claude Code, try:
```
List available MCP servers
```

You should see Figma MCP listed.

## First Steps After Setup

### 1. Import Your Design

Use Claude Code command:
```
/import-design
```

Then provide:
- Figma file URL, or
- Screenshot from Mobbin/Figma

Claude will extract design tokens and create your style guide.

### 2. Generate Style Guide

```
/generate-style-guide
```

This creates a comprehensive style guide at `/design/style-guide.md`.

### 3. Customize Design Tokens

Edit these files based on your design:
- `/constants/colors.ts` - Color palette
- `/constants/typography.ts` - Font system
- `/constants/spacing.ts` - Spacing scale

### 4. Build Your First Screen

```bash
npm run new:screen
```

Or in Claude Code:
```
/add-screen
```

### 5. Add Components

```bash
npm run new:component
```

Or in Claude Code:
```
/add-component
```

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 8081 (default Expo port)
npx kill-port 8081
```

### Metro Bundler Issues

```bash
# Clear Expo cache
npx expo start -c
```

### TypeScript Errors

```bash
# Regenerate types
npm run type-check
```

### Module Not Found

```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Expo Go Connection Issues

- Make sure your computer and phone are on the same WiFi
- Try scanning QR code again
- Check firewall isn't blocking Expo

## Next Steps

1. **Read the README** - Full documentation of features
2. **Check `/design/style-guide.md`** - Understand the design system
3. **Explore existing components** - See how components are built
4. **Join Expo Discord** - Get help from the community

## Recommended VS Code Extensions

- **Expo Tools** - Expo autocomplete and tools
- **ES7+ React/Redux/React-Native snippets** - Code snippets
- **Prettier** - Code formatting
- **ESLint** - Linting
- **Error Lens** - Better error display

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Native Paper](https://reactnativepaper.com/)
- [Supabase Docs](https://supabase.com/docs)

---

**Need Help?**
- Check existing GitHub issues
- Join Expo Discord
- Read Expo documentation
