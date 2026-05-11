import { describe, expect, it } from 'vitest';
import { normalizeCodexModelOverride } from './modelNormalization';

describe('normalizeCodexModelOverride', () => {
    it('prefixes bare GPT model slugs for Codex custom providers', () => {
        expect(normalizeCodexModelOverride('gpt-5.3-codex')).toBe('codex/gpt-5.3-codex');
        expect(normalizeCodexModelOverride('gpt-5.4-mini')).toBe('codex/gpt-5.4-mini');
    });

    it('leaves provider-prefixed and non-GPT model ids unchanged', () => {
        expect(normalizeCodexModelOverride('codex/gpt-5.3-codex')).toBe('codex/gpt-5.3-codex');
        expect(normalizeCodexModelOverride('cx/gpt-5.3-codex')).toBe('cx/gpt-5.3-codex');
        expect(normalizeCodexModelOverride('glm/glm-5')).toBe('glm/glm-5');
        expect(normalizeCodexModelOverride('claude-sonnet-4-5')).toBe('claude-sonnet-4-5');
    });

    it('preserves default reset semantics', () => {
        expect(normalizeCodexModelOverride(undefined)).toBeUndefined();
    });
});
