import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

describe('Design Tokens & Documentation Hygiene', () => {
  it('validates tokens/design-tokens.json schema & hex color format', () => {
    const raw = fs.readFileSync(path.join(root, 'tokens', 'design-tokens.json'), 'utf8');
    const tokens = JSON.parse(raw);
    assert.ok(typeof tokens.product === 'string' && tokens.product.length > 0);
    assert.ok(tokens.color && Object.keys(tokens.color).length >= 5);
    for (const [k, hex] of Object.entries(tokens.color)) {
      assert.match(String(hex), /^#[0-9A-Fa-f]{6}$/, `Invalid hex token for ${k}: ${hex}`);
    }
  });

  it('verifies accessibility audit, security policy & non-empty screens exist', () => {
    assert.ok(fs.existsSync(path.join(root, 'ACCESSIBILITY_AUDIT.md')));
    assert.ok(fs.existsSync(path.join(root, 'SECURITY.md')));
    const screens = fs.readdirSync(path.join(root, 'screens')).filter((f) => /\.(png|jpg|webp)$/i.test(f));
    assert.ok(screens.length >= 1);
  });
});
