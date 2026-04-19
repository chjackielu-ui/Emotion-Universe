import { AnimatePresence, motion } from 'framer-motion'
import type { PropsWithChildren } from 'react'
import { Button } from './Button'

interface ModalProps {
  open: boolean
  title: string
  onClose: () => void
}

export function Modal({ open, title, onClose, children }: PropsWithChildren<ModalProps>) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--modal-overlay)] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.section
            data-theme-surface="true"
            className="w-full max-w-lg rounded-[20px] border border-[var(--modal-border)] bg-[var(--modal-bg)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-[20px]"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <header className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-semibold">{title}</h3>
              <Button variant="ghost" size="sm" onClick={onClose}>
                关闭
              </Button>
            </header>
            <div>{children}</div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
