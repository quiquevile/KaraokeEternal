import React, { useState } from 'react'
import { useIntl } from 'react-intl'
import { useAppDispatch } from 'store/hooks'
import { createUser } from 'routes/Account/modules/users'
import { queueSong } from 'routes/Queue/modules/queue'
import Button from 'components/Button/Button'
import Modal from 'components/Modal/Modal'
import { isNameInUse } from 'lib/nameCheck'
import { commonMessages } from 'lib/messages'
import { libraryMessages } from '../../messages'
import styles from '../TagFilterDialog/TagFilterDialog.css'

const NAME_MIN_LENGTH = 2
const NAME_MAX_LENGTH = 50

interface AddCompanionDialogProps {
  songId: number
  onClose(): void
}

const AddCompanionDialog = ({ songId, onClose }: AddCompanionDialogProps) => {
  const dispatch = useAppDispatch()
  const intl = useIntl()
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const trimmed = name.trim()
  const canSave = trimmed.length >= NAME_MIN_LENGTH && trimmed.length <= NAME_MAX_LENGTH && !busy

  const save = async () => {
    if (!canSave) return

    setBusy(true)
    setError('')

    try {
      if (await isNameInUse(trimmed) && !confirm(intl.formatMessage(commonMessages.nameInUseWarning))) {
        return
      }

      const data = new FormData()
      data.append('name', trimmed)
      data.append('role', 'ghost')

      const res = await dispatch(createUser(data)).unwrap()
      dispatch(queueSong(songId, res.userId))
      onClose()
    } catch (err) {
      setError((err as { message?: string })?.message ?? String(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      onClose={onClose}
      title={intl.formatMessage(libraryMessages.companionTitle)}
      buttons={(
        <div className={styles.buttons}>
          <Button variant='default' disabled={busy} onClick={onClose}>{intl.formatMessage(commonMessages.cancel)}</Button>
          <Button variant='primary' disabled={!canSave} onClick={save}>{intl.formatMessage(commonMessages.accept)}</Button>
        </div>
      )}
    >
      <input
        type='text'
        autoFocus
        maxLength={NAME_MAX_LENGTH}
        placeholder={intl.formatMessage(commonMessages.displayName)}
        value={name}
        onChange={e => setName(e.target.value)}
      />
      {error && <p role='alert'>{error}</p>}
    </Modal>
  )
}

export default AddCompanionDialog
