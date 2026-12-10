# @manelcaro/email-builder-js

Render email documents described as JSON. One package contains the reader, the built-in blocks, and the document helpers.

The source of this package is [manelcaro/email-builder-js](https://github.com/manelcaro/email-builder-js), in `packages/email-builder`. That repository continues [usewaypoint/email-builder-js](https://github.com/usewaypoint/email-builder-js). What changed after that project is listed in the [changelog](https://github.com/manelcaro/email-builder-js/blob/main/CHANGELOG.md).

Requires `react`, `react-dom`, and `zod` in the application that installs it.

## Install

```bash
npm install @manelcaro/email-builder-js react react-dom zod
```

## Render HTML

`renderToStaticMarkup` turns a document into an HTML string. `rootBlockId` is the id of the root block, usually `root`.

```javascript
import { renderToStaticMarkup } from '@manelcaro/email-builder-js';

const document = {
  root: {
    type: 'EmailLayout',
    data: {
      backdropColor: '#F8F8F8',
      canvasColor: '#FFFFFF',
      textColor: '#242424',
      fontFamily: 'MODERN_SANS',
      childrenIds: ['block-1'],
    },
  },
  'block-1': {
    type: 'Text',
    data: {
      style: {
        fontWeight: 'normal',
        padding: { top: 16, bottom: 16, right: 24, left: 24 },
      },
      props: { text: 'Hello world' },
    },
  },
};

const html = renderToStaticMarkup(document, { rootBlockId: 'root' });
```

## Render in React

```javascript
import { Reader } from '@manelcaro/email-builder-js';

<Reader document={document} rootBlockId="root" />;
```

## Blocks

The package exports each built-in block and its Zod schema:

| Export | Role |
| --- | --- |
| `Avatar`, `AvatarPropsSchema` | Avatar image |
| `Button`, `ButtonPropsSchema` | Link button |
| `ColumnsContainer`, `ColumnsContainerPropsSchema` | Columns |
| `Container`, `ContainerPropsSchema` | Padded container |
| `Divider`, `DividerPropsSchema` | Horizontal rule |
| `Heading`, `HeadingPropsSchema` | Heading |
| `Html`, `HtmlPropsSchema` | HTML fragment |
| `Image`, `ImagePropsSchema` | Image |
| `Spacer`, `SpacerPropsSchema` | Vertical space |
| `Text`, `TextPropsSchema` | Text, including Markdown |

Blocks that define defaults also export `AvatarPropsDefaults`, `ButtonPropsDefaults`, `DividerPropsDefaults`, `HeadingPropsDefaults`, `SpacerPropsDefaults`, and `TextPropsDefaults`.

## Document helpers

```javascript
import {
  buildBlockComponent,
  buildBlockConfigurationDictionary,
  buildBlockConfigurationSchema,
} from '@manelcaro/email-builder-js';
```

Use these when an editor registers its own block components on top of the built-in ones.

## License

MIT
