import { LIMITS, type Me, PatchMeBodySchema } from "@route-atlas/core"
import { useMutation } from "@tanstack/react-query"
import { useId, useState } from "react"
import { useTranslation } from "react-i18next"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { api, errorCode } from "@/lib/api"
import { queryClient } from "@/lib/query"

export function NicknameForm({ me, onSaved }: { me: Me; onSaved?: () => void }) {
  const { t } = useTranslation()
  const id = useId()
  const [nickname, setNickname] = useState(me.nickname)
  const save = useMutation({
    mutationFn: (value: string) =>
      api<Me>("/me", { method: "PATCH", body: JSON.stringify({ nickname: value }) }),
    onSuccess: (user) => {
      if (queryClient.getQueryData<Me>(["me"])?.id !== user.id) return
      queryClient.setQueryData(["me"], user)
      setNickname(user.nickname)
      onSaved?.()
    },
  })
  const valid = PatchMeBodySchema.safeParse({ nickname }).success
  const changed = nickname.trim() !== me.nickname
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (valid && changed && !save.isPending) save.mutate(nickname.trim())
      }}
    >
      <label htmlFor={id} className="text-label text-ink-2">
        {t("share.myName")}
      </label>
      <div className="flex items-center gap-2">
        <Avatar name={me.nickname} color={me.color} size="lg" />
        <Input
          id={id}
          value={nickname}
          maxLength={LIMITS.nicknameMax}
          data-testid="share-nickname"
          className="min-w-0 flex-1"
          onChange={(event) => setNickname(event.target.value)}
          disabled={save.isPending}
        />
        <Button
          type="submit"
          variant="secondary"
          data-testid="save-nickname"
          disabled={!valid || !changed || save.isPending}
          loading={save.isPending}
        >
          {t("common.save")}
        </Button>
      </div>
      {save.isError && (
        <p role="alert" className="text-caption text-danger">
          {t(`errors.${errorCode(save.error)}`)}
        </p>
      )}
    </form>
  )
}
