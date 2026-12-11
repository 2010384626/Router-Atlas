const segmenter =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null

/** Use a whole grapheme for the avatar, including emoji and combining marks. */
export function initialOf(name: string): string {
  const trimmed = name.trim()
  if (!trimmed) return "?"
  const first = segmenter
    ? segmenter.segment(trimmed)[Symbol.iterator]().next().value?.segment
    : Array.from(trimmed)[0]
  return (first ?? "?").toLocaleUpperCase()
}
