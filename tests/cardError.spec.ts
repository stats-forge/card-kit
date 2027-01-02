import { beforeAll, describe, expect, it } from 'vitest';

import { CardError, registerFailures } from '../src/error.ts';

import { TEST_FAILURES } from './_failures.ts';

beforeAll(() => {
  const { test_unregistered: _unregistered, ...registered } = TEST_FAILURES;
  registerFailures(registered);
});

describe('CardError.because', () => {
  it('words a failure from the data its reason needs', () => {
    expect(CardError.because('not_allowed', { param: 'username' })).toMatchObject({
      code: 'not_allowed',
      param: 'username',
      reason: 'not_allowed',
    });
  });

  it('words a registered failure', () => {
    expect(CardError.because('test_down', { host: 'registry' })).toMatchObject({
      code: 'upstream',
      message: 'registry is down',
      reason: 'test_down',
      retryable: true,
    });
  });

  it('refuses a declared reason whose table was never registered', () => {
    expect(() => CardError.because('test_unregistered')).toThrow(
      'Failure "test_unregistered" has no wording; register its table',
    );
  });

  it('refuses a second wording for a reason', () => {
    expect(() => {
      registerFailures({ test_gone: TEST_FAILURES.test_gone });
    }).toThrow('Failure "test_gone" already has a wording');
  });

  it('offers no report for a not_found, which no bug caused', () => {
    expect(CardError.because('test_gone').reportable).toBe(false);
  });

  it.each([
    CardError.because('invalid_param', { param: 'from', detail: 'Nope' }),
    CardError.because('missing_param', { params: ['id'] }),
    CardError.because('not_allowed', { param: 'username' }),
  ])('offers no report for $code, which no issue could fix', (error) => {
    expect(error.reportable).toBe(false);
  });

  it('offers a report for a failure that does not say otherwise', () => {
    expect(CardError.because('test_down', { host: 'registry' }).reportable).toBe(true);
  });

  it.each([
    CardError.because('invalid_param', { param: 'width', detail: 'Too wide' }),
    CardError.because('missing_param', { params: ['id'] }),
    CardError.because('not_allowed', { param: 'username' }),
  ])('leaves $message not retryable, by default', (error) => {
    expect(error.retryable).toBe(false);
  });

  it('marks a wrapped failure retryable, as a repeat could answer differently', () => {
    expect(CardError.from(new Error('Nope')).retryable).toBe(true);
  });

  it('carries no reason for a failure it only wrapped', () => {
    expect(CardError.from(new Error('Nope')).reason).toBeUndefined();
  });

  it('wraps a thrown value that is not an error as upstream', () => {
    expect(CardError.from('nope')).toMatchObject({
      code: 'upstream',
      message: 'An unknown error occurred',
    });
  });
});
