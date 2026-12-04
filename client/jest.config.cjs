module.exports = {
  preset: "ts-jest",
  testEnvironment: "jsdom",

  testMatch: [
    "<rootDir>/src/**/*.test.(ts|tsx)"
  ],

  setupFiles: [
    "<rootDir>/src/polyfills.cjs"
  ],

  setupFilesAfterEnv: [
    "<rootDir>/src/setupTests.ts"
  ],

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/src/__mocks__/styleMock.cjs"
  },

  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        tsconfig: {
          target: "ES2020",
          module: "CommonJS",
          moduleResolution: "Node",
          jsx: "react-jsx",
          esModuleInterop: true,
          allowSyntheticDefaultImports: true
        },
        diagnostics: false
      }
    ]
  }
};