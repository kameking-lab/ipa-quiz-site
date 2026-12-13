import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { load } from 'js-yaml';

const workflow = readFileSync(new URL('../workflows/e2e.yml', import.meta.url), 'utf8');
const { on, jobs: definitions } = load(workflow);
const gate = workflow.match(/^  e2e:\r?\n[\s\S]*$/m)?.[0];
assert.ok(gate, 'The required e2e job must exist');
const script = gate.match(/node --input-type=module <<'NODE'\r?\n([\s\S]*?)\r?\n          NODE/)?.[1];
assert.ok(script, 'Exercise the actual aggregation script from the workflow');

function runGate(jobs) {
  const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
    env: { ...process.env, JOB_RESULTS: JSON.stringify(jobs) },
    stdio: 'ignore', // Only the exit status is used.
  });
  assert.ifError(result.error);
  return result.status;
}

test('full runs evaluate both required jobs without skipping on failure', () => {
  assert.match(gate, /^    needs: \[quality, browser\]$/m);
  assert.match(definitions.e2e.if, /^\$\{\{\s*always\(\) &&/);
  assert.equal(definitions.e2e.steps[0].if, undefined);
  assert.match(gate, /^          JOB_RESULTS: \$\{\{ toJSON\(needs\) \}\}$/m);
  assert.doesNotMatch(workflow, /continue-on-error:/);
});

// GitHub's four results plus missing/unknown values must all fail closed.
const statuses = ['success', 'failure', 'skipped', 'cancelled', '', 'unknown'];
for (const quality of statuses) {
  for (const browser of statuses) {
    test(`quality=${quality || 'empty'}, browser=${browser || 'empty'}`, () => {
      assert.equal(
        runGate({ quality: { result: quality }, browser: { result: browser } }),
        quality === 'success' && browser === 'success' ? 0 : 1,
      );
    });
  }
}

for (const jobs of [
  {},
  { quality: { result: 'success' } },
  { browser: { result: 'success' } },
  { quality: {}, browser: { result: 'success' } },
  { quality: { result: 'success' }, browser: { result: 'success' }, extra: { result: 'failure' } },
]) {
  test(`missing or unexpected dependency: ${JSON.stringify(jobs)}`, () => {
    assert.equal(runGate(jobs), 1);
  });
}

test('the aggregate rejects a lookalike dependency even when every supplied job succeeds', () => {
  assert.equal(runGate({ quality: { result: 'success' }, unexpected: { result: 'success' } }), 1);
});

function job(name) {
  const section = workflow.match(new RegExp('^  ' + name + ':\\r?\\n([\\s\\S]*?)(?=^  [\\w-]+:|$(?![\\s\\S]))', 'm'));
  assert.ok(section, 'Missing workflow job: ' + name);
  return section[1];
}

for (const [aggregate, upstream, prefix, total] of [
  ['quality', 'quality-checks', 'unit', 4],
  ['browser', 'browser-build', 'browser', 6],
]) {
  test(aggregate + ' rejects a failed, cancelled, skipped or missing shard', () => {
    const jobs = [upstream, ...Array.from({ length: total }, (_, i) => prefix + '-' + (i + 1))];
    const section = job(aggregate);
    assert.ok(section.includes('needs: [' + jobs.join(', ') + ']'));
    assert.match(definitions[aggregate].if, /^\$\{\{\s*always\(\) &&/);
    const expression = section.match(/\$\{\{\s+(always\(\) && \([\s\S]+?\))\s+\}\}\r?\n\s+run: exit 1/)?.[1];
    assert.ok(expression, 'Exercise the actual failure step');
    // Actions accepts dashes in property names and returns null for a missing dependency.
    const fails = Function('needs', 'always', 'return (' + expression.replace(/needs\.([\w-]+)\./g, 'needs["$1"]?.') + ')');
    const needs = Object.fromEntries(jobs.map(name => [name, { result: 'success' }]));
    assert.equal(fails(needs, () => true), false);
    for (const name of jobs) {
      const missing = { ...needs };
      delete missing[name];
      assert.equal(fails(missing, () => true), true, name);
      for (const result of ['failure', 'cancelled', 'skipped', undefined, '', 'unknown']) {
        assert.equal(fails({ ...needs, [name]: { result } }, () => true), true, name);
      }
    }
    for (let i = 1; i <= total; i++) {
      assert.match(job(prefix + '-' + i), new RegExp('\\n      shard: ' + i + (prefix === 'unit' ? '/4' : '') + '\\r?\\n'));
    }
  });
}

test('the PWA suite follows the browser gate and keeps its dedicated two-browser config', () => {
  const browser = job('browser');
  assert.match(browser, /run: exit 1[\s\S]+pnpm exec playwright test --config tests\/pwa-update\.config\.ts/);
  const pwaConfig = readFileSync(new URL('../../tests/pwa-update.config.ts', import.meta.url), 'utf8');
  assert.match(pwaConfig, /name: "chromium"/);
  assert.match(pwaConfig, /name: "webkit-iphone"/);
});

test('the ID-based build download extracts to the directory that restore reads', () => {
  const shard = readFileSync(new URL('../workflows/browser-shard.yml', import.meta.url), 'utf8');
  const download = shard.match(/uses: actions\/download-artifact@v4\r?\n[\s\S]*?(?=^      - name:)/m)?.[0];
  assert.ok(download);
  assert.match(download, /artifact-ids: \$\{\{ inputs\.artifact-id \}\}/);
  assert.match(download, /path: \$\{\{ runner\.temp \}\}\/browser-build/);
  assert.match(download, /merge-multiple: true/);
  assert.match(shard, /browser-build\.sh restore "\$RUNNER_TEMP\/browser-build"/);
});

test('quality runs all three data validations after its unit and static checks pass', () => {
  let section = job('quality');
  for (const command of [
    'run: exit 1',
    'scripts/check-study-plan-policy.ts',
    'scripts/validate-safety-exams.mjs --require-consultant-five-years --require-explanations',
    'scripts/validate-government-source-links.mjs --skip-live',
  ]) {
    const at = section.indexOf(command);
    assert.ok(at >= 0, command);
    section = section.slice(at + command.length);
  }
});

// Evaluate the expressions from the parsed YAML, including aliases. Missing
// context properties (e.g. pull_request on push) are null in Actions.
function evaluate(expression, github, steps) {
  const code = expression.replace(/^\$\{\{|\}\}$/g, '')
    .replace(/github(?:\.\w+)+/g, path => path.replaceAll('.', '?.'));
  return Function('github', 'steps', 'toJSON', 'always', `"use strict"; return (${code});`)(
    github, steps, value => JSON.stringify(value ?? null), () => true,
  );
}

const units = ['unit-1', 'unit-2', 'unit-3', 'unit-4'];
const browsers = ['browser-1', 'browser-2', 'browser-3', 'browser-4', 'browser-5', 'browser-6'];
const repository = 'owner/project';
const timingBranch = 'cx/quizcdn-20261206';

test('main PRs also trigger checks when a draft becomes ready without a new push', () => {
  assert.deepEqual(on, {
    pull_request: { branches: ['main'], types: ['opened', 'synchronize', 'reopened', 'ready_for_review'] },
    push: { branches: ['main'] },
  });
  assertMode(pullRequest(true, false, 'ready_for_review'), true);
  const names = ['quality-checks', ...units, 'quality', 'browser-build', 'quiz-timing', ...browsers, 'browser', 'e2e'];
  assert.deepEqual(Object.keys(definitions).sort(), names.sort());
  for (const name of names) {
    if (name !== 'e2e') assert.equal(definitions[name].name ?? name, name);
  }
});

test('basic checks run unconditionally and propagate failures and cancellations', () => {
  const checks = definitions['quality-checks'];
  assert.equal(checks.needs, undefined);
  assert.equal(checks.if, undefined);
  for (const step of checks.steps) assert.equal(step.if, undefined);
  assert.deepEqual(checks.steps.flatMap(step => step.run ?? []), [
    'node --test .github/scripts/e2e-workflow.test.mjs', 'pnpm lint', 'pnpm typecheck',
  ]);
});

test('shards retain their workflows and browser jobs require this run’s successful build', () => {
  for (const name of units) assert.equal(definitions[name].uses, './.github/workflows/unit-shard.yml');
  for (const name of browsers) {
    const shard = definitions[name];
    assert.equal(shard.uses, './.github/workflows/browser-shard.yml');
    assert.equal(shard.needs, 'browser-build');
    assert.equal(shard.if, undefined);
    assert.equal(shard.with['artifact-id'], '${{ needs.browser-build.outputs.artifact-id }}');
  }
  assert.equal(definitions['quiz-timing'].needs, 'browser-build');
  assert.doesNotMatch(definitions['quiz-timing'].if, /(?:always|failure|cancelled)\(/);
});

function pullRequest(isPrivate, draft, action = 'opened', head = repository) {
  return {
    event_name: 'pull_request', repository, head_ref: 'feature',
    event: {
      action, repository: { private: isPrivate },
      pull_request: { draft, head: { repo: { full_name: head } }, base: { ref: 'main' } },
    },
  };
}

function push(isPrivate, protectedRef = true) {
  return {
    event_name: 'push', repository, ref: 'refs/heads/main', ref_protected: protectedRef,
    event: { repository: { private: isPrivate } },
  };
}

function assertMode(github, full) {
  for (const name of [...units, 'browser-build', 'quality', 'browser', 'e2e']) {
    assert.equal(evaluate(definitions[name].if, github), full, name);
  }
  assert.equal(evaluate(definitions.e2e.name, github), full ? 'e2e' : 'basic-only');
}

for (const action of ['opened', 'synchronize', 'reopened']) {
  test(action + ' runs basic only for private same-repository drafts', () => {
    for (const isPrivate of [true, false, undefined]) {
      for (const draft of [true, false]) {
        assertMode(pullRequest(isPrivate, draft, action), !(isPrivate === true && draft));
        assertMode(pullRequest(isPrivate, draft, action, 'fork/project'), true);
      }
    }
  });
}

test('only a protected main push in a private repository runs basic checks', () => {
  assertMode(push(true), false);
  assertMode(push(false), true);
  assertMode(push(true, false), true);
  assertMode({ ...push(true), ref_protected: undefined }, true);
  assertMode({ ...push(true), ref: 'refs/heads/other' }, true);
  assertMode({ ...push(true), event_name: 'other' }, true);
});

test('absent or malformed event fields and PR text cannot opt into basic checks', () => {
  for (const value of [undefined, null, '', 'true', 'false', '1', 1, 0, {}, [true]]) {
    assertMode(push(value), true);
    assertMode(pullRequest(value, true), true);
    assertMode(pullRequest(true, value), true);
  }
  const draft = pullRequest(true, true);
  draft.event.pull_request.head.repo = null;
  assertMode(draft, true);
  const pr = pullRequest(false, false);
  pr.event.pull_request.body = 'repository.private=true draft=true';
  delete pr.event.repository;
  assertMode(pr, true);
});

test('timing stays limited to the existing same-repository branch on full runs', () => {
  const timing = definitions['quiz-timing'].if;
  for (const isPrivate of [false, true]) {
    const pr = pullRequest(isPrivate, false);
    assert.equal(evaluate(timing, pr), false);
    pr.head_ref = timingBranch;
    assertMode(pr, true);
    assert.equal(evaluate(timing, pr), true);
    pr.event.pull_request.draft = true;
    assertMode(pr, !isPrivate);
    assert.equal(evaluate(timing, pr), true); // Still requires browser-build.
    pr.event.pull_request.head.repo.full_name = 'fork/project';
    assert.equal(evaluate(timing, pr), false);
    assert.equal(evaluate(timing, push(isPrivate)), false);
  }
});

// Run the workflow's github-script with local API responses, then evaluate the
// steps up to the common measurement. Unset Actions outputs are empty strings.
const timingSteps = definitions['quiz-timing'].steps;
const lookup = timingSteps.find(step => step.id === 'baseline');
const measure = timingSteps.find(step => step.run?.includes('quiz-first-question.mjs'));
const baseSha = 'a'.repeat(40);
const artifactName = `browser-build-${baseSha}-2`;

async function baselineSteps(isPrivate, artifacts) {
  const pr = pullRequest(isPrivate, false);
  pr.head_ref = timingBranch;
  pr.event.pull_request.base.sha = baseSha;
  const outputs = { id: '', run: '', rebuild: '' };
  const core = {
    setOutput(key, value) { outputs[key] = value; },
    setFailed(message) { assert.fail(message); },
  };
  const actions = {
    async listWorkflowRuns(params) {
      assert.equal(params.workflow_id, 'e2e.yml');
      assert.equal(params.branch, 'main');
      assert.equal(params.head_sha, baseSha);
      return { data: { workflow_runs: [{ id: 42, run_attempt: 2 }] } };
    },
    async listWorkflowRunArtifacts(params) {
      assert.equal(params.run_id, 42);
      if (artifacts instanceof Error) throw artifacts;
      return { data: { artifacts } };
    },
  };
  const run = Function('context', 'github', 'core', `return (async () => { ${lookup.with.script} })()`);
  await run({ payload: pr.event, repo: { owner: 'owner', repo: 'project' } }, { rest: { actions } }, core);
  const steps = timingSteps.slice(timingSteps.indexOf(lookup) + 1, timingSteps.indexOf(measure))
    .filter(step => !step.if || evaluate(step.if, pr, { baseline: { outputs } }));
  return { outputs, steps };
}

test('timing uses the unexpired main artifact when present, including on private PRs', async () => {
  for (const isPrivate of [false, true, undefined]) {
    const { outputs, steps } = await baselineSteps(isPrivate, [
      { name: artifactName, expired: true, id: 10 },
      { name: artifactName, expired: false, id: 11 },
    ]);
    assert.equal(steps.length, 1);
    assert.equal(steps[0].uses, 'actions/download-artifact@v4');
    assert.equal(steps[0].with['artifact-ids'], '${{ steps.baseline.outputs.id }}');
    assert.equal(steps[0].with['run-id'], '${{ steps.baseline.outputs.run }}');
    assert.equal(steps[0].with.path, '${{ runner.temp }}/quiz-before');
    assert.equal(outputs.id, '11');
    assert.equal(outputs.run, '42');
  }
});

test('missing or expired private baseline builds the exact base SHA and returns to the PR', async () => {
  for (const artifacts of [[], [
    { name: artifactName, expired: true, id: 10 },
    { name: 'browser-build-other-2', expired: false, id: 11 },
  ]]) {
    const { steps } = await baselineSteps(true, artifacts);
    assert.equal(steps.length, 4);
    const [base, build, candidate, install] = steps;
    for (const checkout of [base, candidate]) {
      assert.equal(checkout.uses, 'actions/checkout@v4');
      assert.equal(checkout.with['persist-credentials'], false);
      assert.notEqual(checkout.with.clean, false);
    }
    assert.equal(base.with.ref, '${{ github.event.pull_request.base.sha }}');
    assert.equal(build.env.BASE_SHA, base.with.ref);
    assert.match(build.run, /set -euo pipefail[\s\S]+pnpm install --frozen-lockfile[\s\S]+pnpm build\s+bash \.github\/scripts\/browser-build\.sh pack "\$RUNNER_TEMP\/quiz-before" "\$BASE_SHA"/);
    assert.equal(candidate.with.ref, '${{ github.sha }}');
    assert.match(install.run, /^pnpm install --frozen-lockfile/);
  }
  assert.equal(measure.if, undefined);
  assert.equal(measure.env.BASE_SHA, '${{ github.event.pull_request.base.sha }}');
  assert.ok(measure.run.includes('test "$(head -n 1 "$before/inputs.txt")" = "$BASE_SHA"'));
  assert.ok(measure.run.includes('sha256sum --check build.sha256'));
  assert.ok(measure.run.includes('browser-build.sh restore "$after" "$GITHUB_SHA"'));
});

test('public and unknown visibility still fail on missing timing artifacts', async () => {
  for (const value of [false, undefined, null, 'true', 1]) {
    await assert.rejects(baselineSteps(value, []), /No unexpired browser build/);
  }
});

test('private timing propagates artifact lookup errors', async () => {
  await assert.rejects(baselineSteps(true, new Error('lookup failed')), /lookup failed/);
});

const groupTemplate = workflow.match(/^  group: (.+)$/m)?.[1];
const cancelExpression = workflow.match(/^  cancel-in-progress: \$\{\{ (.+) \}\}$/m)?.[1];
assert.ok(groupTemplate);
assert.ok(cancelExpression);
function concurrency(github) {
  return {
    group: groupTemplate.replace(/\$\{\{ (.+?) \}\}/g, (_, expression) => evaluate(expression, github)),
    cancel: evaluate(cancelExpression, github),
  };
}
function context(eventName, runId, number) {
  return { workflow: 'E2E', event_name: eventName, run_id: runId, event: { pull_request: { number } } };
}

test('new heads supersede only the same PR; main runs and other workflows remain separate', () => {
  const oldPr = concurrency(context('pull_request', 101, 734));
  const newPr = concurrency(context('pull_request', 102, 734));
  const otherPr = concurrency(context('pull_request', 103, 735));
  const main1 = concurrency(context('push', 104));
  const main2 = concurrency(context('push', 105));
  assert.equal(oldPr.group, newPr.group);
  assert.equal(newPr.cancel, true);
  assert.notEqual(newPr.group, otherPr.group);
  assert.notEqual(newPr.group, main1.group);
  assert.notEqual(main1.group, main2.group);
  assert.equal(main1.cancel, false);
  assert.equal(main2.cancel, false);
  assert.notEqual(newPr.group, concurrency({ ...context('pull_request', 106, 734), workflow: 'Other' }).group);
});
