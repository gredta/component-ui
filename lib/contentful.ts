import { createClient } from 'contentful'

export const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
})

export async function getLandingPage() {
  const entries = await client.getEntries({
    content_type: 'landingPage',
    limit: 1,
  })
  return entries.items[0]?.fields ?? null
}

export async function getAllComponents() {
  const entries = await client.getEntries({
    content_type: 'component',
    order: ['fields.name'],
  })
  return entries.items.map(item => item.fields)
}

export async function getComponentByName(name: string) {
  const entries = await client.getEntries({
    content_type: 'component',
    'fields.name': name,
    limit: 1,
  })
  return entries.items[0]?.fields ?? null
}