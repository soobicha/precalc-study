import Anthropic from '@anthropic-ai/sdk';
// Streams one answer from Claude. Used only when the person adds their own API key.
window.askClaudeAPI = async function ({ apiKey, system, messages, onText }) {
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true, ...(window.__claudeFetch ? { fetch: window.__claudeFetch } : {}) });
  const stream = client.beta.messages.stream({
    model: 'claude-opus-5-5',
    max_tokens: 16000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort: 'medium' },
    cache_control: { type: 'ephemeral' }, // follow-up questions reuse the cached conversation
    system,
    messages,
  });
  for await (const ev of stream) {
    if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') onText(ev.delta.text);
  }
  const msg = await stream.finalMessage();
  return { stopReason: msg.stop_reason, model: msg.model };
};
window.ClaudeErrors = Anthropic;
