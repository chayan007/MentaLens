import { Button, type ButtonProps } from '@/components/Button'
import { useBookSession } from '@/context/BookSessionContext'

interface BookSessionButtonProps extends Omit<ButtonProps, 'to' | 'href' | 'onClick'> {
  serviceHint?: string
}

export function BookSessionButton({
  serviceHint,
  children,
  ...props
}: BookSessionButtonProps) {
  const { openBookModal } = useBookSession()

  return (
    <Button {...props} onClick={() => openBookModal(serviceHint)}>
      {children}
    </Button>
  )
}
