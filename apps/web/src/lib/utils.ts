import { type ClassValue, clsx } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * tailwind-merge 需要知道我们自定义的字号名，否则会把 text-label（字号）和
 * text-ink-2（颜色）当成同一组、互相覆盖。
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "display-sm",
            "title",
            "heading",
            "body",
            "lead",
            "label",
            "caption",
            "micro",
          ],
        },
      ],
    },
  },
})

/** 合并 className，后者覆盖前者的同类工具类（shadcn 约定）。 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
