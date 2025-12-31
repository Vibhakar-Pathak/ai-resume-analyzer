import { execSync } from 'node:child_process';

try {
  const branchName = execSync('git rev-parse --abbrev-ref HEAD', {
    encoding: 'utf-8',
  }).trim();

  // Ignore check for main, develop, or detached HEAD
  if (['main', 'develop', 'HEAD'].includes(branchName)) {
    process.exit(0);
  }

  // Regex: type/AIRESANA-number-description
  const branchRegex =
    /^(chore|feat|fix|refactor|docs|style|perf)\/TestAIRESANA-\d+-[a-z0-9-]+$/;

  if (!branchRegex.test(branchName)) {
    console.error(
      `\n❌ INVALID BRANCH NAME: "${branchName}"\n` +
        'Expected format: <type>/AIRESANA-<number>-<description>\n' +
        'Example: feat/AIRESANA-10-auth-logic\n',
    );
    process.exit(1);
  }
} catch {
  // If not in a git repo or other error, skip validation
  process.exit(0);
}
