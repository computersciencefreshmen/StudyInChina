'use client'

export default function GlobalErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '1.5rem',
          backgroundColor: '#FCF9F7',
          color: '#20201E',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
        }}
      >
        <main
          style={{
            width: '100%',
            maxWidth: '28rem',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E6E2DC',
            borderRadius: '1.25rem',
            padding: '1.75rem',
            boxShadow: '0 10px 28px rgba(32, 32, 30, 0.08)',
          }}
        >
          <p
            style={{
              margin: '0 0 0.45rem',
              color: '#B63B2A',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Study in China Atlas
          </p>
          <h1 style={{ margin: '0 0 0.7rem', fontSize: '1.45rem', lineHeight: 1.2 }}>
            Temporary loading interruption
          </h1>
          <p style={{ margin: '0 0 1.25rem', fontSize: '0.96rem', lineHeight: 1.55, color: '#484742' }}>
            Please retry loading this view or return to the Study in China Atlas home directory.
          </p>
          <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                appearance: 'none',
                border: 0,
                borderRadius: '999px',
                backgroundColor: '#20201E',
                color: '#FCF9F7',
                fontWeight: 600,
                fontSize: '0.92rem',
                padding: '0.7rem 1.25rem',
                cursor: 'pointer',
              }}
            >
              Retry
            </button>
            {/* Full document navigation intentionally bypasses Next router when root layout failed */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/en"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                border: '1px solid #D0CBC4',
                borderRadius: '999px',
                backgroundColor: '#FFFFFF',
                color: '#20201E',
                fontWeight: 600,
                fontSize: '0.92rem',
                padding: '0.7rem 1.25rem',
                textDecoration: 'none',
              }}
            >
              Back to Home
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
