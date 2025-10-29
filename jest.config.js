const { getDefaultConfig } = require('expo/metro-config');

module.exports = {
  preset: 'jest-expo',
  testEnvironment: 'node',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  transformIgnorePatterns: [
    'node_modules/(?!(jest-)?@?react-native|@react-native|@shopify/flash-list|expo(nent)?|expo-.*|@expo|@unimodules|react-clone-referenced-element|react-navigation|nativewind)'
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1'
  },
  collectCoverageFrom: ['app/**/*.{ts,tsx}', 'components/**/*.{ts,tsx}', 'lib/**/*.{ts,tsx}'],
  coverageDirectory: 'coverage'
};
