import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('handles conditional class names', () => {
    const showBar = true;
    const showBaz = false;
    expect(cn('foo', showBar && 'bar', showBaz && 'baz')).toBe('foo bar');
  });

  it('handles undefined and null values', () => {
    expect(cn('foo', undefined, null, 'bar')).toBe('foo bar');
  });

  it('merges tailwind classes with twMerge', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });
});
