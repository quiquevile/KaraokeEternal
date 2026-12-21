import React, { useEffect, useRef, useState } from 'react'
import { useIntl } from 'react-intl'
import { QRCode } from 'react-qrcode-logo'
import Button from 'components/Button/Button'
import Modal, { ModalProps } from 'components/Modal/Modal'
import { sharedMessages } from 'components/messages'
import { buildQrUrl } from 'routes/Player/lib/qrUrl'
import type { IRoomPrefs } from 'shared/types'
import styles from './QRPreviewDialog.css'
import { headerMessages } from '../../../messages'

interface QRPreviewDialogProps {
  qr: IRoomPrefs['qr'] | undefined
  roomId: number
  qrPassword: string | null
  onClose: ModalProps['onClose']
}

const COPIED_MS = 2000
// large enough that the modal always scales it down (crisp) at any width
const QR_SIZE = 600

const QRPreviewDialog = ({ qr, roomId, qrPassword, onClose }: QRPreviewDialogProps) => {
  const intl = useIntl()
  const urlInputRef = useRef<HTMLInputElement>(null)
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => () => {
    if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current)
  }, [])

  // same effective URL the player's QR encodes (unsaved edits included)
  const url = buildQrUrl({
    customUrl: qr?.url,
    roomId,
    password: qrPassword,
    includePassword: qr?.includePassword,
  }).href

  const handleCopy = async () => {
    // the clipboard needs a secure context (HTTPS/localhost): on plain HTTP
    // (a typical party LAN) fall back to selecting the URL for a manual copy
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      urlInputRef.current?.select()
      return
    }

    setIsCopied(true)
    if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current)
    copiedTimerRef.current = setTimeout(() => setIsCopied(false), COPIED_MS)
  }

  return (
    <Modal
      onClose={onClose}
      title={intl.formatMessage(headerMessages.qrCode)}
      className={styles.modal}
      buttons={(
        <Button variant='primary' onClick={onClose}>
          {intl.formatMessage(sharedMessages.close)}
        </Button>
      )}
    >
      <div className={styles.container}>
        <QRCode
          value={url}
          ecLevel='L'
          size={QR_SIZE}
          style={{ width: '100%', height: 'auto' }}
          logoImage={`${document.baseURI}assets/app.png`}
          logoWidth={QR_SIZE * 0.5}
          logoHeight={QR_SIZE * 0.5}
          logoOpacity={0.5}
          qrStyle='dots'
        />
        <input
          ref={urlInputRef}
          type='text'
          readOnly
          value={url}
          className={styles.url}
          onFocus={e => e.target.select()}
          onClick={() => { void handleCopy() }}
        />
        {isCopied && (
          <p className={styles.copied} role='status'>
            {intl.formatMessage(headerMessages.qrCopied)}
          </p>
        )}
      </div>
    </Modal>
  )
}

export default QRPreviewDialog
