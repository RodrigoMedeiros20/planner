export function capitalize(text: string, language?: string) {
  return text.charAt(0).toLocaleUpperCase(language) + text.slice(1)
}
