// Key names on keycaps in the interface language: "Shift+Delete" reads "Umschalt+Entf"
// in German, as German keyboards and the catalog's own sentences name the keys. The
// registry and the dispatcher keep the English names (lib/shortcuts.ts); only what is
// drawn changes. Letters, digits, arrows, ⌘, Alt, Tab and the F keys stay as they are.
import { t } from './i18n'

const NAMES: Record<string, () => string> = {
  Shift: () => t('Shift', { context: 'key' }),
  Ctrl: () => t('Ctrl', { context: 'key' }),
  Enter: () => t('Enter', { context: 'key' }),
  Esc: () => t('Esc', { context: 'key' }),
  Space: () => t('Space', { context: 'key' }),
  Delete: () => t('Delete', { context: 'key' }),
  Backspace: () => t('Backspace', { context: 'key' }),
  Home: () => t('Home', { context: 'key' }),
  End: () => t('End', { context: 'key' }),
  PageUp: () => t('PageUp', { context: 'key' }),
  PageDown: () => t('PageDown', { context: 'key' }),
  Menu: () => t('Menu', { context: 'key' }),
  // The registry writes Esc everywhere but in the settings search; one name on the keycaps.
  Escape: () => t('Esc', { context: 'key' }),
}

// A name counts only as a whole key of a chord or a sequence ("Shift+K", "g Shift+P"),
// never inside a longer word.
const KEY = new RegExp(`(?<=^|[+ ])(${Object.keys(NAMES).join('|')})(?=$|[+ ])`, 'g')

/** A chord or sequence as written in the registry ("Ctrl+Shift+Z", "g Shift+I"), with its key names in the interface language. */
export function keyNames(keys: string): string {
  return keys.replace(KEY, (name) => NAMES[name]())
}
