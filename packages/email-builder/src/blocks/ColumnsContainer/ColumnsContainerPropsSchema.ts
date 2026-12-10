import { z } from 'zod';

import { ColumnsContainerPropsSchema as BaseColumnsContainerPropsSchema } from '../../../../block-columns-container/src/index';

const baseProps = BaseColumnsContainerPropsSchema.shape.props.unwrap().unwrap();

const ColumnsContainerPropsSchema = BaseColumnsContainerPropsSchema.extend({
  props: baseProps
    .extend({
      columns: z.tuple([
        z.object({ childrenIds: z.array(z.string()) }),
        z.object({ childrenIds: z.array(z.string()) }),
        z.object({ childrenIds: z.array(z.string()) }),
      ]),
    })
    .optional()
    .nullable(),
});

export default ColumnsContainerPropsSchema;
export type ColumnsContainerProps = z.infer<typeof ColumnsContainerPropsSchema>;
