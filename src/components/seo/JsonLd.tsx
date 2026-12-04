interface JsonLdProps {
  data: Record<string, unknown> | null;
}

/**
 * Renders structured JSON-LD metadata safely in a server component.
 * Skips rendering when `data` is null (e.g. unconfigured optional schemas).
 */
export function JsonLd({ data }: JsonLdProps) {
  if (!data) {
    return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
