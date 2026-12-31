import { connection } from 'next/server'
import HomePage from './home'

export { generateMetadata } from './home'

// Public visits use the dated ISR route in proxy.ts. Keep the fallback for
// authenticated requests and previews independent of that shared snapshot.
export default async function UncachedHome(props: { params: Promise<{ locale: string }> }) {
  await connection()
  return HomePage(props)
}
