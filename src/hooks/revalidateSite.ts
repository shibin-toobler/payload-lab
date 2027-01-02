import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

// Refreshes every page, because a post can also appear on the home page and the blog list.
// Runs on every save and does not check `_status`: Payload reports documents without a
// `_status` as drafts, so a check would miss unpublishing them.
// Scripts that run outside Next.js must pass `context: { disableRevalidate: true }`.
export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) revalidatePath('/', 'layout')
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (!req.context.disableRevalidate) revalidatePath('/', 'layout')
  return doc
}
