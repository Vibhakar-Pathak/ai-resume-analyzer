import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const commitMsgFile = process.argv[2];
if (!commitMsgFile) process.exit(0);

const commitMsg = readFileSync(commitMsgFile, 'utf-8').trim();

const validTypes = [
  'chore',
  'docs',
  'feat',
  'fix',
  'perf',
  'refactor',
  'style',
].sort();

let validScopes = ['adrs', 'requirements', 'workspace'];
try {
  const projectsJson = execSync('npx nx show projects --json', {
    encoding: 'utf-8',
  });

  const rawProjects = JSON.parse(projectsJson);

  const cleanedProjects = rawProjects.map((p) =>
    p.replace('@ai-resume-analyzer/', ''),
  );
  validScopes = [...validScopes, ...cleanedProjects].sort();
} catch {
  console.warn('⚠️ Could not fetch Nx projects, using default scopes.');
}

const commitRegex = /^(\w+)\((.+)\): \[AIRESANA-\d+\] .+/;
const match = commitMsg.match(commitRegex);

function exitWithError(message, invalidValue = '') {
  console.error(`\n❌ INVALID COMMIT MESSAGE: "${commitMsg}"`);
  if (invalidValue) console.error(`👉 Problematic value: "${invalidValue}"`);

  console.error(`\n${message}`);
  console.error('\n--- Supported Values ---');
  console.error(`🏗️  SCOPES: ${validScopes.join(', ')}`);
  console.error(`🚀 TYPES:  ${validTypes.join(', ')}`);
  console.error(
    '\nExample: feat(resume-analyzer): [AIRESANA-123] add basic layout\n',
  );
  process.exit(1);
}

if (!match) {
  exitWithError('Format must be: type(scope): [AIRESANA-ID] description');
}

const [, type, scope] = match;

if (!validTypes.includes(type)) {
  exitWithError(`"${type}" is not a supported commit type.`, type);
}

if (!validScopes.includes(scope)) {
  exitWithError(`"${scope}" is not a recognized project/scope.`, scope);
}
