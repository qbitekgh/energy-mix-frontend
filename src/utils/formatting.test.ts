import { describe, it, expect } from 'vitest';
import { formatDayLabel, formatDateTime } from './formatting';

describe('formatDayLabel', () => {
  it('formats an ISO date string into a Polish weekday + date label', () => {
    const result = formatDayLabel('2026-07-17');

    expect(result).toContain('lipca');
    expect(result.toLowerCase()).toContain('piątek');
  });
});

describe('formatDateTime', () => {
  it('formats an ISO instant into a Polish short date + time label', () => {
    const result = formatDateTime('2026-07-18T02:00:00Z');

    expect(result).toContain('04:00');
  });
});
