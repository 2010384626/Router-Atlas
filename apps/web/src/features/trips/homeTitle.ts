export interface TitlePart {
  highlighted: boolean
  units: { text: string; index: number }[]
}

/** Split only presentation, retaining the original text verbatim for both languages. */
export function splitHomeTitle(
  title: string,
  highlight: string,
  lang: "zh-CN" | "en",
): TitlePart[] {
  const at = highlight ? title.indexOf(highlight) : -1
  const parts =
    at < 0
      ? [{ text: title, highlighted: false }]
      : [
          { text: title.slice(0, at), highlighted: false },
          { text: highlight, highlighted: true },
          { text: title.slice(at + highlight.length), highlighted: false },
        ]
  let index = 0
  return parts
    .filter((part) => part.text)
    .map((part) => ({
      highlighted: part.highlighted,
      units: (lang === "zh-CN" ? [...part.text] : (part.text.match(/\S+\s*|\s+/g) ?? [])).map(
        (text) => ({ text, index: index++ }),
      ),
    }))
}
