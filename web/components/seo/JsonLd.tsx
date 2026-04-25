/**
 * Renders one or more Schema.org JSON-LD payloads as <script> tags.
 * Use one component instance per schema so each renders as its own
 * <script>, which Google's Rich Results Test parses most reliably.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
