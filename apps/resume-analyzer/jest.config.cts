const nextJest = require('next/jest.js');

const createJestConfig = nextJest({
  // Point this to the actual app folder relative to workspace root
  dir: 'apps/resume-analyzer',
});

const config = {
  displayName: 'resume-analyzer',
  preset: '../../jest.preset.js',
  transform: {
    '^(?!.*\\.(js|jsx|ts|tsx|css|json)$)': '@nx/react/plugins/jest',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: '../../coverage/apps/resume-analyzer',
  testEnvironment: 'jsdom',
};

module.exports = createJestConfig(config);
