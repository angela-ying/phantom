/**
 * app.json holds the configuration. This only adjusts it for builds that talk to the
 * local Firebase emulator (EXPO_PUBLIC_FIREBASE_EMULATOR_HOST set at build time):
 * the emulator speaks plain HTTP, which Android otherwise blocks in release builds.
 */
module.exports = ({ config }) => {
  if (!process.env.EXPO_PUBLIC_FIREBASE_EMULATOR_HOST) return config;
  return {
    ...config,
    plugins: config.plugins.map((p) =>
      Array.isArray(p) && p[0] === 'expo-build-properties'
        ? [p[0], { ...p[1], android: { ...(p[1].android ?? {}), usesCleartextTraffic: true } }]
        : p,
    ),
  };
};
