import { describe, expect, it } from 'vitest';
import { colors, radii, spacing } from '../index.js';

describe('@wordshift/ui-tokens', () => {
  it('defines matching dark and light color palettes', () => {
    expect(colors.dark.bgPrimary).toBeTruthy();
    expect(colors.light.bgPrimary).toBeTruthy();
    expect(colors.dark.accent).toBeTruthy();
    expect(colors.light.accent).toBeTruthy();
  });

  it('defines consistent spacing and radii scales', () => {
    expect(spacing.md).toBe(16);
    expect(radii.full).toBe(9999);
  });
});
