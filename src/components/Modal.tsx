import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'
import styles from './Modal.module.css'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  description?: string
  /** "wide" for long forms (Create / Edit venue), "small" for a short question (Delete venue?) */
  size?: 'normal' | 'wide' | 'small'
  children: ReactNode
}

/**
 * Modal window on top of the current page, built on <dialog>
 * Closes with ✕, Esc or a click outside. While it is open, the page behind is inactive
 * and the focus stays inside (the browser does this for showModal())
 */
function Modal({ isOpen, onClose, title, description, size = 'normal', children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  // Open and close the real <dialog> when isOpen changes
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  // A click on the dark backdrop lands on <dialog> itself, a click on the content does not
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    // The title and description exist only while the modal is open, so they are linked only then
    <dialog
      ref={dialogRef}
      className={size === 'normal' ? styles.dialog : `${styles.dialog} ${styles[size]}`}
      aria-labelledby={isOpen ? titleId : undefined}
      aria-describedby={isOpen && description ? descriptionId : undefined}
      onClose={onClose}
      onClick={handleClick}
    >
      {isOpen && (
        <div className={styles.content}>
          <div className={styles.header}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
              <X size={24} aria-hidden="true" />
            </button>
          </div>
          {description && (
            <p id={descriptionId} className={styles.description}>
              {description}
            </p>
          )}
          <div className={styles.body}>{children}</div>
        </div>
      )}
    </dialog>
  )
}

export default Modal
