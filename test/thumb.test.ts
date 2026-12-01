import { describe, expect, it } from 'vitest';
import { iconAt, thumbOf } from '../src/lib/thumb';

describe('iconAt', () => {
  const icon =
    'https://yt3.ggpht.com/6O5WDZmQgAcyfZOpZx6SsHW5GFbAVlmJ1u-mzKbUNpGya1Z2XU9YnM9nvapdzhAx_VZJKV2bsA=s800-c-k-c0x00ffffff-no-rj';

  it('チャンネルのアイコンは、指定した幅の版の URL にする', () => {
    expect(iconAt(icon, 192)).toBe(icon.replace('=s800-', '=s192-'));
  });

  it('サムネイルはそのまま返す', () => {
    expect(iconAt(thumbOf('dQw4w9WgXcQ'), 64)).toBe(thumbOf('dQw4w9WgXcQ'));
  });
});
