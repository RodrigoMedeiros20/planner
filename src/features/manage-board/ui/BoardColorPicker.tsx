import { useTranslation } from 'react-i18next'
import {
  boardColorClasses,
  boardColors,
  type BoardColor,
} from '@/entities/board'

type BoardColorPickerProps = {
  defaultValue: BoardColor
}

export function BoardColorPicker({ defaultValue }: BoardColorPickerProps) {
  const { t } = useTranslation()

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium">
        {t('boards.form.color')}
      </legend>
      <div className="flex gap-3">
        {boardColors.map((color) => (
          <label key={color} className="cursor-pointer">
            <input
              type="radio"
              name="color"
              value={color}
              defaultChecked={color === defaultValue}
              className="peer sr-only"
            />
            <span
              className={`${boardColorClasses[color].soft} outline-primary peer-focus-visible:ring-ring/50 flex size-11 items-center justify-center rounded-xl outline-offset-2 transition-[outline-color,scale] duration-200 peer-checked:scale-105 peer-checked:outline-2 peer-focus-visible:ring-3 active:scale-95`}
            >
              <span
                className={`${boardColorClasses[color].solid} size-4 rounded-[5px]`}
              />
            </span>
            <span className="sr-only">{t(`boards.colors.${color}`)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
