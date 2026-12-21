import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it } from 'vitest'
import { applyCatalog, loadLanguage } from '../lib/i18n/catalog'
import { ShortcutHelp } from './ShortcutHelp'
import { VIM_HELP } from './vim/help'

afterEach(() => applyCatalog('en', 'en', {}))

describe('ShortcutHelp', () => {
  it('help lists Vim section only when enabled', () => {
    const on = renderToStaticMarkup(<ShortcutHelp onClose={() => undefined} vim extraSections={[VIM_HELP]} />)
    expect(on).toContain('data-help-section="Vim keybindings"')
    expect(on).toContain('data-help-section="Vim command line"')
    for (const k of ['>Shift+G<', '>First task<', '>Delete task<', '3j', ':project &lt;name&gt;', ':new &lt;title&gt;', ':help']) expect(on).toContain(k)
    expect(on).not.toContain('data-vim-hint')

    const off = renderToStaticMarkup(<ShortcutHelp onClose={() => undefined} />)
    expect(off).not.toContain('Vim keybindings</h3>')
    expect(off).not.toContain('>Delete task<')
    expect(off).toContain('data-vim-hint')
    expect(off).toContain('Vim keybindings can be enabled in Settings → Tasks → Keyboard.')
    // The default list is unchanged.
    expect(off).toContain('Toggle this cheat sheet')
  })

  it('speaks German: gestures, typing rules and key names in the language, the real Settings path', async () => {
    await loadLanguage('de')
    const html = renderToStaticMarkup(<ShortcutHelp onClose={() => undefined} />)
    for (const k of ['Über eine Aufgabe wischen (Touch)', 'Griff gedrückt halten (Touch)', 'Mir zugewiesen, Erledigt, Filter', '(erstes Zeichen in der Befehlsleiste)', '(in den Notizen getippt)']) expect(html).toContain(k)
    for (const k of ['>Umschalt+A<', '>Strg+K<', '>Entf<', '>Leertaste<', '>Rücktaste<']) expect(html).toContain(k)
    expect(html).toContain('Einstellungen → Aufgaben → Tastatur')
    for (const k of ['Swipe a task', 'Press and hold', '(touch)', '>Shift+A<', '>Ctrl+K<', '>Space<', '→ Allgemein →']) expect(html).not.toContain(k)
    const vim = renderToStaticMarkup(<ShortcutHelp onClose={() => undefined} vim extraSections={[VIM_HELP]} />)
    expect(vim).toContain('>Umschalt+G<')
    expect(vim).toContain('Einstellungen → Aufgaben → Tastatur')
  })

  it('scrolls the overlay and keeps a close button at the top on small screens', () => {
    const html = renderToStaticMarkup(<ShortcutHelp onClose={() => undefined} />)
    // The overlay itself scrolls (a percentage max-height on the panel failed on iOS Safari).
    expect(html).toContain('overflow-y-auto overscroll-contain')
    expect(html).not.toContain('max-h-full')
    // A close button sits in the pinned header, before any shortcut row.
    const closeAt = html.indexOf('aria-label="Close"')
    expect(closeAt).toBeGreaterThan(-1)
    expect(closeAt).toBeLessThan(html.indexOf('Quick add a task'))
    expect(html).toContain('sticky top-0')
  })

  it('lists the assistant shortcut once, without clashing with another key (in-app-assistant)', async () => {
    const { SHORTCUTS } = await import('../lib/shortcuts')
    const html = renderToStaticMarkup(<ShortcutHelp onClose={() => undefined} />)
    expect(html).toContain('Open the assistant')
    const plain = SHORTCUTS.filter((s) => s.keys.includes('Shift+I'))
    expect(plain).toHaveLength(1)
    // `g` then Shift+I (Import) is a different sequence; nothing else binds plain Shift+I.
    expect(SHORTCUTS.some((s) => s.keys.includes('g Shift+I'))).toBe(true)
    expect(SHORTCUTS.some((s) => s.scope === 'vim' && s.keys.includes('Shift+I'))).toBe(false)
  })

  it('names the command bar prefixes and Ctrl+Enter, and q once (moments-and-onboarding)', async () => {
    const { SHORTCUTS } = await import('../lib/shortcuts')
    const html = renderToStaticMarkup(<ShortcutHelp onClose={() => undefined} />)
    expect(html).toContain('first character in the command bar')
    expect(html).toContain('add what you typed as a task')
    expect(SHORTCUTS.filter((s) => s.keys.includes('q') && s.scope === 'global').map((s) => s.id)).toEqual(['list.quick-add'])
  })
})
