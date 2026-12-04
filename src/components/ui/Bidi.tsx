/**
 * Renders a content string with every Latin run (eSIM, SuperQi, 24/7, +964…, emails)
 * wrapped in <bdi dir="ltr">, so mixed Arabic/Latin lines never scramble.
 * Use it wherever a string from site.ts may contain Latin text.
 */
// A run starts and ends on a letter or digit, so sentence punctuation ("eSIM." / "SuperQi.")
// stays in the Arabic flow and lands on the correct (left) side in RTL.
const WORD = '[A-Za-z0-9](?:[A-Za-z0-9@._/+-]*[A-Za-z0-9])?'
const LATIN_RUN = new RegExp(`(\\+?${WORD}(?:\\s+${WORD})*)`)

export function Bidi({ text }: { text: string }) {
  const parts = text.split(LATIN_RUN)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <bdi key={i} dir="ltr">
            {part}
          </bdi>
        ) : (
          part
        ),
      )}
    </>
  )
}
