import React from 'react';
import { renderToStaticMarkup as baseRenderToStaticMarkup } from 'react-dom/server';

import Reader, { TReaderDocument } from '../Reader/core';

type TOptions = {
  rootBlockId: string;
};
export default function renderToStaticMarkup(document: TReaderDocument, { rootBlockId }: TOptions) {
  const rootBlock = document[rootBlockId];
  let backdropColor: string | undefined;
  if (rootBlock?.type === 'EmailLayout') {
    backdropColor = rootBlock.data.backdropColor ?? '#F5F5F5';
  }

  return (
    '<!DOCTYPE html>' +
    baseRenderToStaticMarkup(
      <html>
        <body
          style={{
            margin: 0,
            boxSizing: 'border-box',
            backgroundColor: backdropColor,
          }}
          {...({ bgcolor: backdropColor } as React.HTMLAttributes<HTMLBodyElement>)}
        >
          <Reader document={document} rootBlockId={rootBlockId} />
        </body>
      </html>
    )
  );
}
