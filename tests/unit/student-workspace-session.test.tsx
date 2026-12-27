import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { StudentWorkspace } from '@/components/features/StudentWorkspace'

afterEach(() => vi.unstubAllGlobals())

const signedIn = () => Response.json({
  available: true, workspace: { revision: 1, preferences: {}, favorites: [] },
})
const signedOut = () => Response.json({ available: true, workspace: null })
const sessionChanged = () => window.dispatchEvent(new Event('studycn:student-session-changed'))

it('keeps the newest session while the initial workspace request is still in flight', async () => {
  let resolveInitial!: (response: Response) => void
  const delayed = new Promise<Response>(resolve => { resolveInitial = resolve })
  const read = vi.fn().mockReturnValueOnce(delayed).mockImplementation(async () => signedIn())
  vi.stubGlobal('fetch', read)
  const { container } = render(<StudentWorkspace locale="en" confirmed={null} enabled onRestore={vi.fn()} />)
  act(() => { sessionChanged() })
  expect(read).not.toHaveBeenCalled()
  const details = container.querySelector('details')!
  details.open = true
  fireEvent(details, new Event('toggle'))
  expect(read).toHaveBeenCalledTimes(1)
  await act(async () => { sessionChanged() })
  expect(read).toHaveBeenCalledTimes(2)
  await act(async () => { resolveInitial(signedOut()) })
  expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
  expect(screen.queryByLabelText('Email address')).toBeNull()
  expect(details.open).toBe(true)
})

it('does not restore data from a prior session after signing out in another control', async () => {
  let resolveRestore!: (response: Response) => void
  const delayed = new Promise<Response>(resolve => { resolveRestore = resolve })
  const read = vi.fn().mockImplementationOnce(async () => signedIn())
    .mockReturnValueOnce(delayed).mockImplementation(async () => signedOut())
  vi.stubGlobal('fetch', read)
  const restore = vi.fn()
  const { container } = render(<StudentWorkspace locale="en" confirmed={null} enabled onRestore={restore} />)
  const details = container.querySelector('details')!
  details.open = true
  fireEvent(details, new Event('toggle'))
  const action = await screen.findByRole('button', { name: 'Restore from the cloud' })
  fireEvent.click(action)
  await waitFor(() => expect(read).toHaveBeenCalledTimes(2))
  await act(async () => { sessionChanged() })
  await act(async () => { resolveRestore(signedIn()) })
  expect(restore).not.toHaveBeenCalled()
  expect(screen.getByLabelText('Email address')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Sign out' })).toBeNull()
})
