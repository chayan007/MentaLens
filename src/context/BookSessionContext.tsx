import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

interface BookSessionContextValue {
  isOpen: boolean
  serviceHint: string | undefined
  openBookModal: (serviceHint?: string) => void
  closeBookModal: () => void
}

const BookSessionContext = createContext<BookSessionContextValue | null>(null)

export function BookSessionProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [serviceHint, setServiceHint] = useState<string | undefined>()

  const openBookModal = useCallback((hint?: string) => {
    setServiceHint(hint)
    setIsOpen(true)
  }, [])

  const closeBookModal = useCallback(() => {
    setIsOpen(false)
    setServiceHint(undefined)
  }, [])

  const value = useMemo(
    () => ({ isOpen, serviceHint, openBookModal, closeBookModal }),
    [isOpen, serviceHint, openBookModal, closeBookModal],
  )

  return <BookSessionContext.Provider value={value}>{children}</BookSessionContext.Provider>
}

export function useBookSession() {
  const ctx = useContext(BookSessionContext)
  if (!ctx) {
    throw new Error('useBookSession must be used within BookSessionProvider')
  }
  return ctx
}
