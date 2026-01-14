// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Add support for older React Native versions
config.resolver.sourceExts = ['jsx', 'js', 'ts', 'tsx', 'json'];
config.resolver.assetExts = ['png', 'jpg', 'jpeg', 'gif', 'webp'];

// Add support for hermes
config.resolver.enableHermes = true;

// Add support for symlinks (used in some monorepo setups)
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Default resolution
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
