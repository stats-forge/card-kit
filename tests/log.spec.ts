import { afterEach, describe, expect, it, vi } from 'vitest';

import { consoleLogger } from '../src/log.ts';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('the console logger', () => {
  it('writes to the console as it stands when called', () => {
    // silenced: the spies only record what reached the console
    const log = vi.spyOn(console, 'log').mockReturnValue();
    const error = vi.spyOn(console, 'error').mockReturnValue();
    consoleLogger.log('note');
    consoleLogger.error('failure');

    expect(log).toHaveBeenCalledWith('note');
    expect(error).toHaveBeenCalledWith('failure');
  });
});
