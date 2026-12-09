import { describe, it } from 'vitest';

import { CardError } from '../src/error.ts';

import './_failures.ts';

// never run by vitest: lint's type check is what checks the expectations inside
describe('CardError.because types', () => {
  it('takes data exactly where a reason needs it', () => {
    // @ts-expect-error `not_allowed` needs the param it refused
    CardError.because('not_allowed');
    // @ts-expect-error `test_gone` is worded without data
    CardError.because('test_gone', {});
    // @ts-expect-error no table declares it
    CardError.because('never_declared');
    CardError.because('test_down', { host: 'registry' });
  });

  it('is built by the class alone', () => {
    // @ts-expect-error only the class builds one
    throw new CardError('Nope', { code: 'upstream' });
  });
});
