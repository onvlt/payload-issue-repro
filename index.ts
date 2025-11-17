import {
  $createServerBlockNode,
  $createServerInlineBlockNode as fn1,
} from '@payloadcms/richtext-lexical'
//       ^ works                 ^ error
import { $createServerInlineBlockNode as fn2 } from 'node_modules/@payloadcms/richtext-lexical/dist/features/blocks/server/nodes/InlineBlocksNode'
//       ^ works

console.log(fn2)
