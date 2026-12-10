export { default as renderToStaticMarkup } from './renderers/renderToStaticMarkup';

export {
  ReaderBlockSchema,
  TReaderBlock,
  //
  ReaderDocumentSchema,
  TReaderDocument,
  //
  ReaderBlock,
  TReaderBlockProps,
  //
  TReaderProps,
  default as Reader,
} from './Reader/core';

export * from '../../block-avatar/src/index';
export * from '../../block-button/src/index';
export * from '../../block-columns-container/src/index';
export * from '../../block-container/src/index';
export * from '../../block-divider/src/index';
export * from '../../block-heading/src/index';
export * from '../../block-html/src/index';
export * from '../../block-image/src/index';
export * from '../../block-spacer/src/index';
export * from '../../block-text/src/index';
export {
  buildBlockComponent,
  buildBlockConfigurationDictionary,
  buildBlockConfigurationSchema,
} from '../../document-core/src/index';
