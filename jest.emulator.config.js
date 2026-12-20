/**
 * Tests that run against the local Firebase emulator (security rules and the
 * trip-sharing data layer). Run with `npm run test:emulator`, which starts the
 * emulator, runs these, and stops it again.
 */
module.exports = {
  testEnvironment: 'node',
  testMatch: ['<rootDir>/firebase/__tests__/**/*.test.ts'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
  transform: { '^.+\\.[jt]sx?$': ['babel-jest', { presets: ['babel-preset-expo'] }] },
  transformIgnorePatterns: ['/node_modules/'],
  testTimeout: 20000,
  // The files share one emulator and each clears it between tests, so they must not overlap.
  maxWorkers: 1,
};
