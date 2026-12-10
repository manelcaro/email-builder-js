import React from 'react';

import { describe, expect, it } from '@jest/globals';
import { cleanup, render } from '@testing-library/react';

import { Button } from '.';

describe('block-button', () => {
  it('renders with default values', () => {
    expect(render(<Button />).asFragment()).toMatchSnapshot();
  });

  it('links an allowed url and a template', () => {
    expect(render(<Button props={{ text: 'Go', url: 'https://listmonk.app@TrackLink' }} />).getByRole('link').getAttribute('href')).toBe(
      'https://listmonk.app@TrackLink'
    );
    cleanup();
    expect(render(<Button props={{ text: 'Unsub', url: '{{ UnsubscribeURL }}' }} />).getByRole('link').getAttribute('href')).toBe(
      '{{ UnsubscribeURL }}'
    );
  });

  it('does not link a javascript url', () => {
    const view = render(<Button props={{ text: 'Click', url: 'javascript:alert(1)' }} />);
    expect(view.queryByRole('link')).toBeNull();
    expect(view.getByText('Click').textContent).toBe('Click');
  });
});
