import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { format, parse } from 'date-fns'
import { CalendarDays } from 'lucide-react'
import { enUS, ptBR } from 'react-day-picker/locale'
import { cn } from 'cn'
import { Button } from '@/shared/ui/button'
import { Calendar } from '@/shared/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover'

const DATE_FORMAT = 'yyyy-MM-dd'
const calendarLocales = { 'pt-BR': ptBR, en: enUS }

type DatePickerProps = {
  id?: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  clearLabel?: string
  invalid?: boolean
}

function DatePicker({
  id,
  value,
  onChange,
  placeholder,
  clearLabel,
  invalid,
}: DatePickerProps) {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const selected = value ? parse(value, DATE_FORMAT, new Date()) : undefined
  const locale =
    calendarLocales[i18n.language as keyof typeof calendarLocales] ?? ptBR

  function select(date: Date | undefined) {
    onChange(date ? format(date, DATE_FORMAT) : '')
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          aria-invalid={invalid}
          className={cn(
            'dark:bg-input/30 h-11 w-full justify-start gap-2 bg-transparent px-3 font-normal',
            !selected && 'text-muted-foreground',
          )}
        >
          <CalendarDays aria-hidden="true" />
          {selected
            ? new Intl.DateTimeFormat(i18n.language, {
                dateStyle: 'medium',
              }).format(selected)
            : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-1">
        <Calendar
          mode="single"
          locale={locale}
          selected={selected}
          defaultMonth={selected}
          onSelect={select}
          autoFocus
          className="[--cell-size:--spacing(10)]"
        />
        {clearLabel && selected && (
          <Button
            type="button"
            variant="ghost"
            onClick={() => select(undefined)}
            className="h-10"
          >
            {clearLabel}
          </Button>
        )}
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker }
