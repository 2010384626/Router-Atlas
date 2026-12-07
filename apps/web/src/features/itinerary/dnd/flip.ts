import { cssSpring, cssTransition } from "../springCss"

/**
 * 列表里卡片的两种位移动画（DESIGN.md §5.2，都用 spring.smooth 的曲线）：
 * - 拖拽中让位：给 [data-flip] 元素设 transform（CSS transition），不改布局；
 * - 放下 / 取消 / "移到…" / 删除之后归位：FLIP——记下变化前的位置，布局变了之后从旧位置用
 *   Web Animations 动画回到新位置。都交给合成线程，40 张卡片的一天也不卡。
 */

const SHIFT_TRANSITION = cssTransition("transform", cssSpring.smooth)

/** 拖拽开始：给列表里的动画元素加上让位用的 transition（之后新出现的元素在重新测量时补上） */
export function prepareShift(elements: readonly HTMLElement[]) {
  for (const el of elements) {
    if (el.dataset.shiftable !== undefined) continue
    el.dataset.shiftable = ""
    el.style.transition = SHIFT_TRANSITION
  }
}

/** 让位：文档顺序里从 anchor 起的元素整体下移 shift（anchor = Infinity 表示都不移） */
export function applyShift(elements: readonly HTMLElement[], anchor: number, shift: number) {
  elements.forEach((el, i) => {
    const want = i >= anchor ? shift : 0
    const current = Number(el.dataset.shift ?? 0)
    if (current === want) return
    el.style.transform = want ? `translate3d(0, ${want}px, 0)` : ""
    if (want) el.dataset.shift = String(want)
    else delete el.dataset.shift
  })
}

/** 当前每个动画元素（按 data-flip）相对 root 的视觉位置，含正在进行的位移 */
export function captureFlip(root: HTMLElement): Map<string, number> {
  const rootTop = root.getBoundingClientRect().top
  const positions = new Map<string, number>()
  for (const el of root.querySelectorAll<HTMLElement>("[data-flip]")) {
    const key = el.dataset.flip
    if (key) positions.set(key, el.getBoundingClientRect().top - rootTop)
  }
  return positions
}

/** 停掉正在进行的归位动画（新的拖拽开始时） */
export function cancelFlip(running: Set<Animation>) {
  for (const animation of running) animation.cancel()
  running.clear()
}

/**
 * 归位：清掉拖拽时的位移，量出新布局里的位置，从 before 记下的位置动画过去。
 * exclude 里的元素直接到位（被放下的卡片由拖拽浮层飞过去，不能自己再动一次）。
 */
export function playFlip(
  root: HTMLElement,
  before: Map<string, number>,
  running: Set<Animation>,
  {
    exclude,
    animate,
    stagger = false,
  }: { exclude?: string | null; animate: boolean; stagger?: boolean },
) {
  cancelFlip(running)
  const elements = [...root.querySelectorAll<HTMLElement>("[data-flip]")]
  for (const el of elements) {
    el.style.transition = ""
    el.style.transform = ""
    delete el.dataset.shift
    delete el.dataset.shiftable
  }
  if (!animate) return
  // 先统一读位置，再统一开始动画，避免读写交错反复触发布局
  const rootTop = root.getBoundingClientRect().top
  const moves: [HTMLElement, number][] = []
  for (const el of elements) {
    const key = el.dataset.flip
    if (!key || key === exclude) continue
    const from = before.get(key)
    if (from === undefined) continue
    const dy = from - (el.getBoundingClientRect().top - rootTop)
    if (Math.abs(dy) >= 1) moves.push([el, dy])
  }
  for (const [index, [el, dy]] of moves.entries()) {
    const animation = el.animate(
      [{ transform: `translate3d(0, ${dy}px, 0)` }, { transform: "translate3d(0, 0, 0)" }],
      {
        duration: cssSpring.smooth.duration,
        easing: cssSpring.smooth.easing,
        delay: stagger ? Math.min(index * 30, 300) : 0,
        fill: "backwards",
      },
    )
    running.add(animation)
    const done = () => running.delete(animation)
    animation.addEventListener("finish", done)
    animation.addEventListener("cancel", done)
  }
}
