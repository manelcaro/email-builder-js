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
});
