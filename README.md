# TodoAppCodeChallenge

A React Native Todo App Challenge with compatibility for both latest and older versions of React Native and Expo.

## Compatibility

This project has been configured to work with:
- Latest versions of React Native and Expo
- Older versions of React Native and Expo

## Setup Instructions

### Option 1: Automatic Setup (Recommended)

Run the setup script which will handle installing dependencies with the correct compatibility settings:

```bash
npm run setup
```

This script will:
1. Back up your package-lock.json (if it exists)
2. Install required Babel plugins for compatibility
3. Install main dependencies with fallback mechanisms

### Option 2: Manual Setup

If the automatic setup doesn't work, you can try these steps manually:

1. Install dependencies with legacy peer deps:

```bash
npm install --legacy-peer-deps
```

2. If you encounter Babel plugin issues, install them separately:

```bash
npm install --save-dev --legacy-peer-deps @babel/plugin-proposal-export-namespace-from @babel/plugin-proposal-decorators @babel/plugin-proposal-class-properties @babel/plugin-proposal-private-methods @babel/plugin-proposal-private-property-in-object
```

## Running the App

After setup is complete, you can run the app with:

```bash
npm start
```

This will start the Expo development server. You can then:
- Press `a` to open on Android emulator/device
- Press `i` to open on iOS simulator/device
- Press `w` to open in web browser

## Troubleshooting

If you encounter issues:

1. **Dependency conflicts**: Try clearing the cache and reinstalling:
   ```bash
   npx expo-cli start --clear
   ```

2. **Metro bundler issues**: Reset the cache:
   ```bash
   npm start -- --reset-cache
   ```

3. **Babel transformation errors**: Make sure the Babel plugins are correctly installed:
   ```bash
   npm install --save-dev --legacy-peer-deps @babel/plugin-proposal-export-namespace-from @babel/plugin-proposal-decorators @babel/plugin-proposal-class-properties @babel/plugin-proposal-private-methods @babel/plugin-proposal-private-property-in-object
   ```

4. **For older Expo versions**: If you need to use an older version of Expo, you can modify the package.json file to use a specific version:
   ```json
   "expo": "~48.0.0",
   "react": "18.2.0",
   "react-native": "0.71.8"
   ```
   Then run `npm run setup` again.

## Project Structure

- `App.js`: Main application component
- `navigation/AppNavigator.js`: Navigation configuration
- `screens/`: Contains all the screen components
  - `HomeScreen.js`: Home screen with task list
  - `AddTaskScreen.js`: Screen for adding new tasks
