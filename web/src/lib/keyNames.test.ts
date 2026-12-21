import { afterEach, describe, expect, it } from 'vitest'
import { applyCatalog, loadLanguage } from './i18n/catalog'
import { keyNames } from './keyNames'

afterEach(() => applyCatalog('en', 'en', {}))

describe('keyNames', () => {
  it('leaves the registry spelling in English', () => {
    for (const k of ['Shift+K', 'Ctrl+Shift+Z', 'g Shift+P', 'Space', 'Delete', 'Home', '⌘+Enter', 'Esc']) expect(keyNames(k)).toBe(k)
    expect(keyNames('Escape')).toBe('Esc')
  })

  it('names the keys as German keyboards do', async () => {
    await loadLanguage('de')
    expect(keyNames('Shift+K')).toBe('Umschalt+K')
    expect(keyNames('Ctrl+Shift+Z')).toBe('Strg+Umschalt+Z')
    expect(keyNames('g Shift+P')).toBe('g Umschalt+P')
    expect(keyNames('Alt+Shift+↑')).toBe('Alt+Umschalt+↑')
    expect(keyNames('Shift+F10')).toBe('Umschalt+F10')
    expect(keyNames('Space')).toBe('Leertaste')
    expect(keyNames('Delete')).toBe('Entf')
    expect(keyNames('Backspace')).toBe('Rücktaste')
    expect(keyNames('Home')).toBe('Pos1')
    expect(keyNames('End')).toBe('Ende')
    expect(keyNames('PageUp')).toBe('Bild↑')
    expect(keyNames('PageDown')).toBe('Bild↓')
    expect(keyNames('Menu')).toBe('Menü')
    expect(keyNames('Escape')).toBe('Esc')
    // Unchanged: ⌘, Alt, Tab, Enter, Esc, letters, a name inside a longer word.
    expect(keyNames('⌘+Shift+Enter')).toBe('⌘+Umschalt+Enter')
    expect(keyNames('Tab')).toBe('Tab')
    expect(keyNames('Esc')).toBe('Esc')
    expect(keyNames('Ending')).toBe('Ending')
  })
})
