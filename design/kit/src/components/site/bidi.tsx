/**
 * Renders a copy string whose Latin runs are wrapped in {braces} (content/site.ts convention):
 * each run becomes an LTR-isolated <bdi>, so "SuperQi", "eSIM", codes and phone numbers
 * never reorder the Arabic around them.
 */
export function Bidi({ text }: { text: string }) {
  const parts = text.split(/(\{[^}]+\})/)
  // One span, so a flex parent (buttons have a gap) never spaces the runs apart.
  return (
    <span>
      {parts.map((part, i) =>
        part.startsWith("{") && part.endsWith("}") ? (
          <bdi key={i} dir="ltr">
            {part.slice(1, -1)}
          </bdi>
        ) : (
          part
        )
      )}
    </span>
  )
}

/** The same string without the markers, for alt text, aria-labels and the clipboard. */
export const plain = (text: string) => text.replace(/[{}]/g, "")
