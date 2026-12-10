const ALLOWED_SCHEMES = ['http', 'https', 'mailto', 'tel'];
const FORBIDDEN_SCHEME = /(?:javascript|data|vbscript)\s*:/i;

// Returns a href that is safe to render, or null when the value must not be linked.
// Accepts http, https, mailto and tel, and {{ }} templates (Handlebars, Mustache, Go).
// Rejects javascript:, data: and vbscript: anywhere in the value.
export default function safeHref(value: string | null | undefined): string | null {
  if (value == null) {
    return null;
  }
  const trimmed = value.trim();
  if (trimmed === '' || FORBIDDEN_SCHEME.test(trimmed)) {
    return null;
  }

  const remainder = trimmed.replace(/\{\{[\s\S]*?\}\}/g, '').trim();
  if (remainder === '') {
    return trimmed;
  }

  const scheme = remainder.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);
  if (scheme) {
    return ALLOWED_SCHEMES.includes(scheme[1].toLowerCase()) ? trimmed : null;
  }

  if (trimmed.includes('{{')) {
    return trimmed;
  }

  return null;
}
