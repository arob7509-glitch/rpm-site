/**
 * Drop this component anywhere in a page component (server or client)
 * to inject page-specific JSON-LD structured data.
 *
 * Usage:
 *   <StructuredData schema={videoObjectSchema} />
 *   <StructuredData schema={[schemaA, schemaB]} />
 */

type SchemaObject = Record<string, unknown>

interface StructuredDataProps {
  schema: SchemaObject | SchemaObject[]
}

export default function StructuredData({ schema }: StructuredDataProps) {
  const data = Array.isArray(schema)
    ? { '@context': 'https://schema.org', '@graph': schema }
    : schema

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
