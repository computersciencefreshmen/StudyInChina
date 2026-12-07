'use client'

type PaddleEvent = {
  name?: string
}

type PaddleGlobal = {
  Environment?: {
    set?: (env: 'sandbox' | 'production') => void
  }
  Initialize?: (options: {
    token: string
    eventCallback?: (event: PaddleEvent) => void
  }) => void
  Checkout?: {
    open?: (options: {
      transactionId: string
      settings?: {
        displayMode?: 'overlay'
        theme?: 'light' | 'dark'
        locale?: string
        successUrl?: string
      }
    }) => void
  }
}

declare global {
  interface Window {
    Paddle?: PaddleGlobal
  }
}

export interface OpenPaddleOverlayOptions {
  transactionId: string
  clientToken: string
  env: 'sandbox' | 'production'
  locale?: string
  successUrl?: string
  onCompleted?: () => void
  onClosed?: () => void
}

const PADDLE_SCRIPT_SRC = 'https://cdn.paddle.com/paddle/v2/paddle.js'

let scriptLoadPromise: Promise<boolean> | null = null
let initializedToken: string | null = null
let initializedEnv: 'sandbox' | 'production' | null = null
let activeHandlers: { onCompleted?: () => void; onClosed?: () => void } = {}

function toPaddleLocale(locale?: string): string | undefined {
  if (!locale) return undefined
  if (locale === 'zh') return 'zh-Hans'
  return locale
}

function loadPaddleScript(): Promise<boolean> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(false)
  }
  if (window.Paddle?.Checkout?.open) {
    return Promise.resolve(true)
  }
  if (scriptLoadPromise) {
    return scriptLoadPromise
  }

  scriptLoadPromise = new Promise<boolean>(resolve => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${PADDLE_SCRIPT_SRC}"]`)
    if (existing) {
      if (window.Paddle?.Checkout?.open) {
        resolve(true)
        return
      }
      existing.addEventListener('load', () => resolve(Boolean(window.Paddle?.Checkout?.open)), { once: true })
      existing.addEventListener('error', () => {
        scriptLoadPromise = null
        resolve(false)
      }, { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = PADDLE_SCRIPT_SRC
    script.async = true
    script.onload = () => resolve(Boolean(window.Paddle?.Checkout?.open))
    script.onerror = () => {
      scriptLoadPromise = null
      resolve(false)
    }
    document.head.appendChild(script)
  })

  return scriptLoadPromise
}

/** Open Paddle.js v2 overlay checkout for an existing Paddle transaction ID. */
export async function openPaddleOverlayCheckout(options: OpenPaddleOverlayOptions): Promise<boolean> {
  const loaded = await loadPaddleScript()
  const paddle = typeof window !== 'undefined' ? window.Paddle : undefined
  if (!loaded || !paddle?.Initialize || !paddle?.Checkout?.open) {
    return false
  }

  activeHandlers = {
    onCompleted: options.onCompleted,
    onClosed: options.onClosed,
  }

  try {
    if (initializedEnv !== options.env || initializedToken !== options.clientToken) {
      if (options.env === 'sandbox' && initializedEnv === null) {
        paddle.Environment?.set?.('sandbox')
      }
      paddle.Initialize({
        token: options.clientToken,
        eventCallback: (event) => {
          if (event?.name === 'checkout.completed') {
            activeHandlers.onCompleted?.()
          } else if (event?.name === 'checkout.closed') {
            activeHandlers.onClosed?.()
          }
        },
      })
      initializedEnv = options.env
      initializedToken = options.clientToken
    }

    paddle.Checkout.open({
      transactionId: options.transactionId,
      settings: {
        displayMode: 'overlay',
        theme: 'light',
        ...(toPaddleLocale(options.locale) ? { locale: toPaddleLocale(options.locale) } : {}),
        ...(options.successUrl ? { successUrl: options.successUrl } : {}),
      },
    })
    return true
  } catch {
    return false
  }
}
