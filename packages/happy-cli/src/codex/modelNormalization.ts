/**
 * Happy's remote model picker sends Codex catalog slugs such as
 * `gpt-5.3-codex`. Custom Codex providers often require provider-prefixed
 * model ids, for example `codex/gpt-5.3-codex`.
 */
export function normalizeCodexModelOverride(model: string | undefined): string | undefined {
    if (!model) return undefined;
    if (model.includes('/')) return model;
    if (/^gpt-/i.test(model)) return `codex/${model}`;
    return model;
}
