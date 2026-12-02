import { useCallback } from 'react'
import { useApp } from '../store/contexts'
import km from './km'
import en from './en'

export const DEFAULT_LANGUAGE = 'km'
export const SUPPORTED_LANGUAGES = ['km', 'en']
export const MESSAGES = { km, en }

export function normalizeLanguage(language) {
  return language === 'en' ? 'en' : DEFAULT_LANGUAGE
}

function resolveKey(dict, key) {
  if (!dict || !key) return undefined
  const parts = String(key).split('.')
  let current = dict
  for (const part of parts) {
    if (current == null || typeof current !== 'object') return undefined
    current = current[part]
  }
  return typeof current === 'string' ? current : undefined
}

function interpolate(template, params) {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (_, token) =>
    params[token] !== undefined && params[token] !== null ? String(params[token]) : '',
  )
}

export function translate(language, key, params) {
  const lang = normalizeLanguage(language)
  const raw = resolveKey(MESSAGES[lang], key) ?? resolveKey(MESSAGES[DEFAULT_LANGUAGE], key)
  if (raw === undefined) return key
  return interpolate(raw, params)
}

export function useI18n() {
  const { language, toggleLanguage, updateSettingsSection } = useApp()
  const activeLanguage = normalizeLanguage(language)

  const t = useCallback(
    (key, params) => translate(activeLanguage, key, params),
    [activeLanguage],
  )

  const setLanguage = useCallback(
    (nextLang) => {
      updateSettingsSection('languageCurrency', {
        language: normalizeLanguage(nextLang),
      })
    },
    [updateSettingsSection],
  )

  return {
    language: activeLanguage,
    isKhmer: activeLanguage === 'km',
    isEnglish: activeLanguage === 'en',
    toggleLanguage,
    setLanguage,
    t,
  }
}

export { km, en }
