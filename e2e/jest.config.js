/** @type {import('@jest/types').Config.InitialOptions} */
const config = {
  testRunner: "jest-circus/runner",
  testTimeout: 120000,
  testRegex: "onboarding\\.e2e\\.ts$",
  transform: {
    "^.+\\.[jt]sx?$": [
      "babel-jest",
      {
        presets: [
          ["@babel/preset-env", { targets: { node: "current" } }],
          "@babel/preset-typescript",
        ],
      },
    ],
  },
  verbose: true,
  reporters: ["detox/runners/jest/reporter"],
  globalSetup: "detox/runners/jest/globalSetup",
  globalTeardown: "detox/runners/jest/globalTeardown",
  testEnvironment: "detox/runners/jest/testEnvironment",
};

module.exports = config;
