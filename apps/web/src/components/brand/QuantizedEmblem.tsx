import { useEffect, useId, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { mountField } from "./animateField"
import { BrandMark, FlatGeometry } from "./BrandMark"
import { VIEW_BOX } from "./geometry"
import { FIELD_BACKGROUND, GRIDS, type Preset } from "./lineField"
import "./quantized-emblem.css"

export type QuantizedEmblemProps = { className?: string } & (
  | { variant: "poster"; size?: never }
  | { variant?: "badge"; size?: 44 | 64 | 88 }
)

function Field({ preset, covered = false }: { preset: Preset; covered?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const controller = useRef<ReturnType<typeof mountField>>(null)
  const grid = GRIDS[preset]
  useEffect(() => {
    if (!canvas.current) return
    const field = mountField(canvas.current, preset)
    controller.current = field
    return () => {
      field?.destroy()
      controller.current = null
    }
  }, [preset])
  useEffect(() => {
    controller.current?.setCovered(covered)
  }, [covered])
  return (
    <canvas
      ref={canvas}
      className="qe-canvas"
      data-testid={`emblem-field-${preset}`}
      data-grid={`${grid.cols}x${grid.rows}`}
    />
  )
}

/** The poster fills its container. Badges use a fixed-size grid, never a downscaled poster. */
export function QuantizedEmblem({
  variant = "badge",
  size = 64,
  className = "",
}: QuantizedEmblemProps) {
  const { t } = useTranslation()
  const [source, setSource] = useState(false)
  const artId = useId()
  if (variant === "badge") {
    return (
      <div
        role="img"
        aria-label={t("brand.emblem")}
        data-testid={`emblem-badge-${size}`}
        className={`qe-badge ${className}`}
        style={{ width: size, height: size, background: FIELD_BACKGROUND }}
      >
        <Field preset={size} />
      </div>
    )
  }
  return (
    <div
      data-testid="emblem-poster"
      data-source={source}
      className={`qe-poster ${className}`}
      style={{ background: FIELD_BACKGROUND }}
    >
      <div className="qe-header">
        <span className="qe-signature">
          <BrandMark size={24} />
          {t("common.appName")}
        </span>
        <span className="qe-hint text-caption" data-testid="emblem-scan-hint">
          {t("brand.scan")}
        </span>
      </div>
      <div id={artId} className="qe-art" role="img" aria-label={t("brand.emblem")}>
        <Field preset="poster" covered={source} />
        <svg
          className="qe-source"
          data-testid="emblem-source"
          aria-hidden="true"
          focusable="false"
          viewBox={VIEW_BOX}
        >
          <FlatGeometry />
        </svg>
      </div>
      <button
        type="button"
        className="qe-reveal text-label"
        data-testid="emblem-reveal"
        aria-pressed={source}
        aria-controls={artId}
        onClick={() => setSource((value) => !value)}
      >
        {t(source ? "brand.back" : "brand.reveal")}
        <svg
          viewBox="0 0 20 20"
          width={16}
          height={16}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
          focusable="false"
        >
          <path d="M3 10h13m-5-5 5 5-5 5" />
        </svg>
      </button>
    </div>
  )
}
