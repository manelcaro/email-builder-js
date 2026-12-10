import { describe, expect, it } from '@jest/globals';

import safeHref from '../src/safeHref';

describe('safeHref', () => {
  it('accepts an allowed scheme', () => {
    expect(safeHref('https://listmonk.app')).toBe('https://listmonk.app');
    expect(safeHref('https://listmonk.app@TrackLink')).toBe('https://listmonk.app@TrackLink');
    expect(safeHref('mailto:a@b.c')).toBe('mailto:a@b.c');
    expect(safeHref('tel:+34111222333')).toBe('tel:+34111222333');
  });

  it('accepts a template', () => {
    expect(safeHref('{{ UnsubscribeURL }}')).toBe('{{ UnsubscribeURL }}');
    expect(safeHref('{{ TrackLink "https://google.com" }}')).toBe('{{ TrackLink "https://google.com" }}');
    expect(safeHref('{{ UnsubscribeURL }}?manage=true')).toBe('{{ UnsubscribeURL }}?manage=true');
    expect(safeHref('https://example.com/{{ .Path }}')).toBe('https://example.com/{{ .Path }}');
  });

  it('rejects an empty value or a forbidden scheme', () => {
    expect(safeHref('')).toBeNull();
    expect(safeHref('   ')).toBeNull();
    expect(safeHref(null)).toBeNull();
    expect(safeHref('javascript:alert(1)')).toBeNull();
    expect(safeHref('JaVaScRiPt:alert(1)')).toBeNull();
    expect(safeHref('{{ "javascript:alert(1)" }}')).toBeNull();
    expect(safeHref('data:text/html,hi')).toBeNull();
    expect(safeHref('vbscript:msgbox(1)')).toBeNull();
    expect(safeHref('ftp://files.example')).toBeNull();
  });
});
