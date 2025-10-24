const path = require('path');
const { getDefaultConfig } = require('@react-native/metro-config');

const root = path.resolve(__dirname, '..');

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
module.exports = (async () => {
  try {
    const { withMetroConfig } = await import('react-native-monorepo-config');
    return withMetroConfig(getDefaultConfig(__dirname), {
      root,
      dirname: __dirname,
    });
  } catch (error) {
    console.error('Failed to load react-native-monorepo-config:', error);
    // Fallback to default config
    return getDefaultConfig(__dirname);
  }
})();
