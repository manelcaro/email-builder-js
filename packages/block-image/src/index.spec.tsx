import React from 'react';

import { describe, expect, it } from '@jest/globals';
import { cleanup, render } from '@testing-library/react';

import { Image } from '.';

describe('block-image', () => {
  it('renders with default values', () => {
    expect(render(<Image />).asFragment()).toMatchSnapshot();
  });

  it('links an allowed href and a template', () => {
    expect(
      render(<Image props={{ url: 'https://example.com/a.png', linkHref: 'mailto:a@b.c' }} />).getByRole('link').getAttribute('href')
    ).toBe('mailto:a@b.c');
    cleanup();
    expect(
      render(<Image props={{ url: 'https://example.com/a.png', linkHref: '{{ UnsubscribeURL }}?manage=true' }} />)
        .getByRole('link')
        .getAttribute('href')
    ).toBe('{{ UnsubscribeURL }}?manage=true');
  });

  it('does not link a javascript href', () => {
    const view = render(<Image props={{ url: 'https://example.com/a.png', alt: 'Pic', linkHref: 'javascript:alert(2)' }} />);
    expect(view.queryByRole('link')).toBeNull();
    expect(view.getByAltText('Pic').getAttribute('src')).toBe('https://example.com/a.png');
  });

  it('sets the width attribute to 100% when the user did not set a width', () => {
    const view = render(<Image props={{ url: 'https://example.com/a.png', alt: 'Pic' }} />);
    const image = view.getByAltText('Pic');
    expect(image.getAttribute('width')).toBe('100%');
    expect(image.getAttribute('height')).toBeNull();
  });

  it('sets the width attribute to 100% when width is null and keeps a height the user set', () => {
    const missing = render(<Image props={{ alt: 'Pic', width: null }} />);
    expect(missing.getByAltText('Pic').getAttribute('width')).toBe('100%');
    expect(missing.getByAltText('Pic').getAttribute('height')).toBeNull();
    cleanup();
    const sized = render(<Image props={{ alt: 'Pic', width: 200, height: 80 }} />);
    expect(sized.getByAltText('Pic').getAttribute('width')).toBe('200');
    expect(sized.getByAltText('Pic').getAttribute('height')).toBe('80');
  });

  it('keeps a width the user set and does not invent a height', () => {
    const view = render(<Image props={{ url: 'https://example.com/a.png', alt: 'Pic', width: 320 }} />);
    const image = view.getByAltText('Pic');
    expect(image.getAttribute('width')).toBe('320');
    expect(image.getAttribute('height')).toBeNull();
  });
});
