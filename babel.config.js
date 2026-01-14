module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Support for older React Native versions
      '@babel/plugin-proposal-export-namespace-from',
      
      // Add React Native reanimated support if needed
      // 'react-native-reanimated/plugin',
      
      // Support for decorators
      ['@babel/plugin-proposal-decorators', { legacy: true }],
      
      // Support for class properties
      ['@babel/plugin-proposal-class-properties', { loose: true }],
      
      // Support for private methods
      ['@babel/plugin-proposal-private-methods', { loose: true }],
      
      // Support for private property in object
      ['@babel/plugin-proposal-private-property-in-object', { loose: true }]
    ]
  };
};
