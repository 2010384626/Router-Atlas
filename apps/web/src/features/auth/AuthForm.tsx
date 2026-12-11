import {
  type ErrorCode,
  LIMITS,
  LoginBodySchema,
  RegisterBodySchema,
} from "@route-atlas/core/schema"
import { Cloud, Eye, EyeOff } from "lucide-react"
import { type SubmitEvent, useId, useState } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { Input } from "@/components/ui/input"
import { useTrips } from "@/features/trips/queries"
import { errorCode } from "@/lib/api"
import { authenticate } from "./session"

export type AuthMode = Parameters<typeof authenticate>[0]
const fieldErrors = {
  username: "auth.invalidUsername",
  password: "auth.invalidPassword",
  nickname: "auth.invalidNickname",
} as const

type Field = keyof typeof fieldErrors
type FormError = { field?: Field; key: (typeof fieldErrors)[Field] | `errors.${ErrorCode}` }

/** Shared and read-only trips are not trips created by this guest. */
function GuestClaim() {
  const { t } = useTranslation()
  const { data: trips } = useTrips()
  const count = trips?.filter((trip) => trip.role === "owner").length ?? 0
  if (count === 0) return null
  return (
    <p
      className="flex items-start gap-2 rounded-md bg-brand-tint px-3 py-2.5 text-caption text-brand-text"
      data-testid="auth-claim"
    >
      <Cloud aria-hidden="true" className="size-4 shrink-0" />
      {t("auth.claim", { count })}
    </p>
  )
}

export function AuthForm({
  mode,
  headingId,
  isGuest,
  submitting,
  onSubmittingChange,
}: {
  mode: AuthMode
  headingId: string
  isGuest: boolean
  submitting: boolean
  onSubmittingChange: (submitting: boolean) => void
}) {
  const { t } = useTranslation()
  const id = useId()
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState<FormError | null>(null)
  const registering = mode === "register"
  const submitLabel = t(registering ? "auth.create" : "auth.signIn")

  function inputProps(name: Field) {
    const invalid = error?.field === name
    return {
      name,
      id: `${id}-${name}`,
      "data-testid": `auth-${name}`,
      "aria-invalid": invalid || undefined,
      "aria-describedby": invalid ? `${id}-error` : undefined,
      readOnly: submitting,
    }
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return
    const form = event.currentTarget
    function report(issue: FormError) {
      setError(issue)
      const input = issue.field && form.elements.namedItem(issue.field)
      if (input instanceof HTMLInputElement) input.focus()
    }

    // Read the actual inputs (including password-manager autofill). Never store credentials in
    // the URL, a mutation cache or browser storage, and never normalize whitespace in a password.
    const values = new FormData(form)
    const nickname = values.get("nickname")
    const result = (registering ? RegisterBodySchema : LoginBodySchema).safeParse({
      username: values.get("username"),
      password: values.get("password"),
      nickname: typeof nickname === "string" ? nickname.trim() || undefined : undefined,
    })
    if (!result.success) {
      const field = result.error.issues[0]?.path[0]
      if (field === "username" || field === "password" || field === "nickname") {
        report({ field, key: fieldErrors[field] })
      } else {
        report({ key: "errors.INVALID_REQUEST" })
      }
      return
    }
    setError(null)
    onSubmittingChange(true)
    try {
      await authenticate(mode, result.data)
      // The page redirects when the authenticated identity arrives in useMe().
    } catch (cause) {
      const code = errorCode(cause)
      onSubmittingChange(false)
      report({ field: code === "USERNAME_TAKEN" ? "username" : undefined, key: `errors.${code}` })
    }
  }

  return (
    <form
      method="post"
      noValidate
      aria-labelledby={headingId}
      aria-busy={submitting || undefined}
      className="flex flex-col gap-4"
      onSubmit={submit}
      onInput={() => setError(null)}
    >
      <div className="flex flex-col gap-1">
        <label className="text-label" htmlFor={`${id}-username`}>
          {t("auth.username")}
        </label>
        <Input
          {...inputProps("username")}
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          placeholder={t("auth.usernameHint")}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-label" htmlFor={`${id}-password`}>
          {t("auth.password")}
        </label>
        <div className="relative">
          <Input
            {...inputProps("password")}
            type={visible ? "text" : "password"}
            autoComplete={registering ? "new-password" : "current-password"}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            placeholder={t("auth.passwordHint")}
            className="pr-12"
          />
          <div className="absolute inset-y-0 right-1 flex items-center">
            <IconButton
              data-testid="auth-password-toggle"
              aria-controls={`${id}-password`}
              label={t(visible ? "auth.hidePassword" : "auth.showPassword")}
              onClick={() => setVisible(!visible)}
              disabled={submitting}
            >
              {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
            </IconButton>
          </div>
        </div>
      </div>
      {registering && (
        <div className="flex flex-col gap-1">
          <label className="flex items-baseline gap-2 text-label" htmlFor={`${id}-nickname`}>
            {t("auth.nickname")}
            <span className="text-caption text-ink-3">{t("auth.optional")}</span>
          </label>
          <Input
            {...inputProps("nickname")}
            autoComplete="nickname"
            placeholder={t("auth.nicknameHint")}
          />
        </div>
      )}
      {error && (
        <p
          id={`${id}-error`}
          data-testid="auth-error"
          role="alert"
          className="text-label text-danger"
        >
          {t(error.key, { max: LIMITS.nicknameMax })}
        </p>
      )}
      {isGuest && <GuestClaim />}
      <Button
        type="submit"
        variant="primary"
        data-testid="auth-submit"
        loading={submitting}
        aria-label={submitLabel}
      >
        {submitLabel}
      </Button>
    </form>
  )
}
