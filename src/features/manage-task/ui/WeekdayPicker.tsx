import { useTranslation } from 'react-i18next'

const weekdays = [0, 1, 2, 3, 4, 5, 6]

function getWeekdayName(
  day: number,
  language: string,
  style: 'narrow' | 'long',
) {
  const sunday = new Date(2026, 0, 4)
  const date = new Date(sunday)
  date.setDate(sunday.getDate() + day)
  return new Intl.DateTimeFormat(language, { weekday: style }).format(date)
}

type WeekdayPickerProps = {
  value: number[]
  onChange: (days: number[]) => void
  invalid?: boolean
}

export function WeekdayPicker({
  value,
  onChange,
  invalid,
}: WeekdayPickerProps) {
  const { i18n } = useTranslation()

  function toggle(day: number) {
    onChange(
      value.includes(day)
        ? value.filter((selected) => selected !== day)
        : [...value, day],
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {weekdays.map((day) => (
        <label key={day} className="cursor-pointer">
          <input
            type="checkbox"
            checked={value.includes(day)}
            onChange={() => toggle(day)}
            aria-invalid={invalid}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className="border-input peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary peer-focus-visible:ring-ring/50 flex size-10 items-center justify-center rounded-full border text-sm font-semibold uppercase transition-[background-color,color,border-color,scale] duration-200 peer-focus-visible:ring-3 active:scale-90"
          >
            {getWeekdayName(day, i18n.language, 'narrow')}
          </span>
          <span className="sr-only">
            {getWeekdayName(day, i18n.language, 'long')}
          </span>
        </label>
      ))}
    </div>
  )
}
