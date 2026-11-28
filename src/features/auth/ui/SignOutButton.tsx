import { useTranslation } from 'react-i18next'
import { LogOut } from 'lucide-react'
import { supabase } from '@/shared/api/supabase'
import { Button } from '@/shared/ui/button'

export function SignOutButton() {
  const { t } = useTranslation()

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={() => supabase.auth.signOut()}
      className="text-muted-foreground h-11 w-full justify-start gap-3 rounded-[10px] px-3 font-normal"
    >
      <LogOut className="size-[18px]" aria-hidden="true" />
      {t('auth.signOut')}
    </Button>
  )
}
