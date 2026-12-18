'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { Button } from '@/components/ui'
import type { LaunchLocale } from '@/i18n/config'
import { useIsNativeAppShell } from './NativeComplianceGuards'

const KEY = 'studycn:offline-programs:v1'
const EVENT = 'studycn:offline-programs-changed'
const LIMIT = 50

type OfflineProgram = {
  id: string
  slug: string
  name: string
  university: string
  summary: string
  checkedOn: string
  reviewAfter: string
}

const labels = {
  en: { open: 'Offline copies', save: 'Save offline', remove: 'Remove offline copy', added: 'Ready to view offline.', failed: 'Offline saving is unavailable in this browser or storage is full.', full: 'Remove an offline copy before saving another.', install: 'Add to Home Screen', help: 'Open this page in Safari or Chrome. Use the Share or browser menu to add it to your Home Screen.' },
  zh: { open: '查看离线收藏', save: '保存供离线查看', remove: '移除离线副本', added: '已保存到当前设备。', failed: '当前浏览器无法离线保存，或设备存储空间不足。', full: '请先移除一份离线副本，再保存新项目。', install: '添加到主屏幕', help: '在 Safari 或 Chrome 打开本页，从分享菜单或浏览器菜单将网站添加到主屏幕。' },
  ru: { open: 'Офлайн-копии', save: 'Сохранить офлайн', remove: 'Удалить офлайн-копию', added: 'Сохранено на этом устройстве.', failed: 'Браузер не поддерживает сохранение или нет свободного места.', full: 'Удалите одну офлайн-копию перед сохранением новой.', install: 'Добавить на главный экран', help: 'Откройте страницу в Safari или Chrome и добавьте её на главный экран из меню браузера или меню «Поделиться».' },
  de: { open: 'Offline-Kopien', save: 'Offline speichern', remove: 'Offline-Kopie entfernen', added: 'Auf diesem Gerät gespeichert.', failed: 'Der Browser unterstützt das Speichern nicht oder der Speicher ist voll.', full: 'Entferne eine Offline-Kopie, bevor du eine weitere speicherst.', install: 'Zum Startbildschirm hinzufügen', help: 'Öffne die Seite in Safari oder Chrome und füge sie über das Teilen- oder Browser-Menü zum Startbildschirm hinzu.' },
  fr: { open: 'Copies hors connexion', save: 'Enregistrer hors connexion', remove: 'Supprimer la copie', added: 'Enregistré sur cet appareil.', failed: 'Ce navigateur ne permet pas cet enregistrement ou le stockage est plein.', full: 'Supprimez une copie avant d’en enregistrer une autre.', install: 'Ajouter à l’écran d’accueil', help: 'Ouvrez cette page dans Safari ou Chrome et utilisez le menu Partager ou le menu du navigateur.' },
  es: { open: 'Copias sin conexión', save: 'Guardar sin conexión', remove: 'Eliminar copia', added: 'Guardado en este dispositivo.', failed: 'El navegador no permite guardar o el almacenamiento está lleno.', full: 'Elimina una copia antes de guardar otra.', install: 'Añadir a la pantalla de inicio', help: 'Abre esta página en Safari o Chrome y usa el menú Compartir o el menú del navegador para añadirla a la pantalla de inicio.' },
} satisfies Record<LaunchLocale, Record<string, string>>

function subscribe(refresh: () => void) {
  window.addEventListener('storage', refresh)
  window.addEventListener(EVENT, refresh)
  return () => {
    window.removeEventListener('storage', refresh)
    window.removeEventListener(EVENT, refresh)
  }
}

function readStorage() {
  try { return window.localStorage.getItem(KEY) ?? '[]' } catch { return '[]' }
}

function readPrograms(raw: string) {
  try {
    const records: unknown = JSON.parse(raw)
    if (Array.isArray(records)) {
      return records.filter((record): record is OfflineProgram => Boolean(record && typeof record.id === 'string'))
    }
  } catch { /* A corrupt local collection can be rebuilt from favorites. */ }
  return []
}

function writePrograms(records: OfflineProgram[]) {
  window.localStorage.setItem(KEY, JSON.stringify(records))
  window.dispatchEvent(new Event(EVENT))
}

async function prepareOfflineShell() {
  if (!navigator.serviceWorker) throw new Error('Service workers are unavailable')
  const registration = await navigator.serviceWorker.register('/atlas-sw.js', { scope: '/' })
  if (registration.active?.state === 'activated') return
  const worker = registration.installing ?? registration.waiting ?? registration.active
  if (!worker) throw new Error('Offline shell could not be installed')

  await new Promise<void>((resolve, reject) => {
    const finish = (ready: boolean) => {
      clearTimeout(timeout)
      worker.removeEventListener('statechange', check)
      if (ready) resolve()
      else reject(new Error('Offline shell installation was interrupted'))
    }
    const check = () => {
      if (worker.state === 'activated') finish(true)
      if (worker.state === 'redundant') finish(false)
    }
    const timeout = setTimeout(() => finish(false), 10_000)
    worker.addEventListener('statechange', check)
    check()
  })
}

type InstallPrompt = Event & { prompt: () => Promise<unknown> }

export function OfflineViewTools({ locale }: { locale: LaunchLocale }) {
  const copy = labels[locale]
  const raw = useSyncExternalStore(subscribe, readStorage, () => '[]')
  const isNative = useIsNativeAppShell()
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null)
  const [help, setHelp] = useState(false)

  useEffect(() => {
    const keepPrompt = (event: Event) => {
      event.preventDefault()
      setPrompt(event as InstallPrompt)
    }
    window.addEventListener('beforeinstallprompt', keepPrompt)
    return () => window.removeEventListener('beforeinstallprompt', keepPrompt)
  }, [])

  const install = async () => {
    if (!prompt) {
      setHelp((visible) => !visible)
      return
    }
    setPrompt(null)
    try { await prompt.prompt() } catch { setHelp(true) }
  }

  const savedOfflineCount = readPrograms(raw).length
  if (isNative && savedOfflineCount === 0) return null

  return <div className="atlas-stack" style={{ gap: '.5rem' }}>
    <div className="record-card__actions">
      {savedOfflineCount > 0 && <a href={`/saved-offline.html?lang=${locale}`} className="atlas-button atlas-button--secondary atlas-button--small">{copy.open}</a>}
      {!isNative && (
        <Button type="button" variant="quiet" size="small" data-native-hide-pwa="true" aria-expanded={!prompt ? help : undefined} onClick={() => void install()}>{copy.install}</Button>
      )}
    </div>
    {!isNative && help && <p role="status" data-native-hide-pwa="true">{copy.help}</p>}
  </div>
}

export function OfflineSaveButton({ locale, program }: { locale: LaunchLocale; program: OfflineProgram }) {
  const copy = labels[locale]
  const raw = useSyncExternalStore(subscribe, readStorage, () => '[]')
  const saved = readPrograms(raw).some(({ id }) => id === program.id)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')

  const toggle = async () => {
    setStatus('')
    setBusy(true)
    try {
      if (saved) {
        writePrograms(readPrograms(readStorage()).filter(({ id }) => id !== program.id))
      } else {
        await prepareOfflineShell()
        const collection = readPrograms(readStorage()).filter(({ id }) => id !== program.id)
        if (collection.length >= LIMIT) {
          setStatus(copy.full)
          return
        }
        writePrograms([...collection, program])
        setStatus(copy.added)
      }
    } catch { setStatus(copy.failed) }
    finally { setBusy(false) }
  }

  return <div>
    <Button type="button" variant="quiet" size="small" aria-pressed={saved} disabled={busy} onClick={() => void toggle()}>
      {saved ? copy.remove : copy.save}
    </Button>
    <p aria-live="polite">{status}</p>
  </div>
}
