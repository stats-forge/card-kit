/**
 * @file A package's failures, as the error specs register and throw them.
 */

import type { Failure } from '../src/error.ts';

const TEST_FAILURES = {
  test_gone: (): Failure => ({ code: 'not_found', message: 'Gone' }),
  test_down: ({ host }: { host: string }): Failure => ({
    code: 'upstream',
    retryable: true,
    message: `${host} is down`,
  }),
  test_unregistered: (): Failure => ({ code: 'upstream', message: 'Never registered' }),
};

type TestFailures = typeof TEST_FAILURES;

declare module '../src/error.ts' {
  // oxlint-disable-next-line typescript/no-empty-object-type -- the augmentation under test
  interface Failures extends TestFailures {}
}

export { TEST_FAILURES };
