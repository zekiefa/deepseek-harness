// @vitest-environment jsdom
/** Help resolution shared by shipped presets and presets that declare their own copy. */
import { describe, expect, it } from 'vitest'
import { resolvePresetGuide } from '../src/client/PresetGuideDialog.tsx'
import { en } from '../src/client/locales.ts'

/** The runtime's own `{name}` substitution, so a test reads the shown text. */
function translate(key: keyof typeof en, params?: Record<string, unknown>): string {
  const template = en[key]
  return params === undefined
    ? template
    : template.replace(/\{(\w+)\}/g, (match, name: string) => name in params ? String(params[name]) : match)
}

const declared = { intro: 'Intro line', explanation: 'Explanation body', usage: '### Example\nDo it.' }

describe('resolvePresetGuide', () => {
  it('keeps resolving a shipped preset through its locale keys', () => {
    expect(resolvePresetGuide({ id: 'standard' }, true, translate, 'Standard')).toBeDefined()
  })

  it('renders the copy a custom preset declares', () => {
    const guide = resolvePresetGuide({ id: 'architect', name: 'Architect', guide: declared }, false, translate, 'architect')
    expect(guide).toEqual({ title: 'Architect', ...declared })
  })

  it('falls back to the given title when the declaration publishes no name', () => {
    const guide = resolvePresetGuide({ id: 'architect', guide: declared }, false, translate, 'Architect')
    expect(guide?.title).toBe('Architect')
  })

  it('offers no help when a custom preset declares none', () => {
    expect(resolvePresetGuide({ id: 'architect', name: 'Architect' }, false, translate, 'Architect')).toBeUndefined()
  })
})
