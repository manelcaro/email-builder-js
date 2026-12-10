/**
 * @jest-environment node
 */

import { describe, expect, it } from '@jest/globals';

import renderToStaticMarkup from './renderToStaticMarkup';

describe('renderToStaticMarkup', () => {
  it('renders into a string', () => {
    const result = renderToStaticMarkup(
      {
        root: {
          type: 'Container',
          data: {
            props: {
              childrenIds: [],
            },
          },
        },
      },
      { rootBlockId: 'root' }
    );
    expect(result).toEqual(
      '<!DOCTYPE html><html><body style="margin:0;box-sizing:border-box"><div></div></body></html>'
    );
  });

  it('paints an EmailLayout backdrop color on the body', () => {
    const result = renderToStaticMarkup(
      {
        root: {
          type: 'EmailLayout',
          data: {
            backdropColor: '#112233',
            childrenIds: [],
          },
        },
      },
      { rootBlockId: 'root' }
    );
    expect(result).toContain(
      '<body style="margin:0;box-sizing:border-box;background-color:#112233" bgcolor="#112233">'
    );
    expect(result).toContain('<div style="background-color:#112233;');
  });

  it('uses the default backdrop when an EmailLayout omits it', () => {
    const result = renderToStaticMarkup(
      {
        root: {
          type: 'EmailLayout',
          data: {
            childrenIds: [],
          },
        },
      },
      { rootBlockId: 'root' }
    );
    expect(result).toContain(
      '<body style="margin:0;box-sizing:border-box;background-color:#F5F5F5" bgcolor="#F5F5F5">'
    );
    expect(result).toContain('<div style="background-color:#F5F5F5;');
  });
});
