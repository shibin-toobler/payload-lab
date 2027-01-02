import type { Access, Where } from 'payload'

// Documents saved before drafts were turned on have no `_status`.
// `not_equals: 'draft'` keeps them visible; `equals: 'published'` would hide them.
export const notDraft: Where = { _status: { not_equals: 'draft' } }

// For the REST and GraphQL APIs. The Local API skips this, so site pages add `notDraft` themselves.
export const publishedOrLoggedIn: Access = ({ req: { user } }) => (user ? true : notDraft)

export const loggedIn: Access = ({ req: { user } }) => Boolean(user)
