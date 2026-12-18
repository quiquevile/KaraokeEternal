import type { MessageDescriptor } from 'react-intl'

// messages shared across areas with identical meaning and grammar.
// Rule: share an ID if and only if the meaning is identical in every
// use; when in doubt (gender, number, verb/adjective), keep separate IDs:
// a duplicated es.json line is cheaper than a wrong translation.
export const commonMessages: Record<string, MessageDescriptor> = {
  cancel: { id: 'common.cancel', defaultMessage: 'Cancel' },
  accept: { id: 'common.accept', defaultMessage: 'Accept' },
  done: { id: 'common.done', defaultMessage: 'Done' },
  addFolder: { id: 'common.addFolder', defaultMessage: 'Add Folder' },
  equalizer: { id: 'common.equalizer', defaultMessage: 'Equalizer' },
  language: { id: 'common.language', defaultMessage: 'Language' },
  play: { id: 'common.play', defaultMessage: 'Play' },
  playerOptions: { id: 'common.playerOptions', defaultMessage: 'Player Options' },
  songInfo: { id: 'common.songInfo', defaultMessage: 'Song info' },
  deleteSong: { id: 'common.deleteSong', defaultMessage: 'Delete song' },
  editSong: { id: 'common.editSong', defaultMessage: 'Edit song' },
  editArtist: { id: 'common.editArtist', defaultMessage: 'Edit artist' },
  checkArtistTitle: { id: 'common.checkArtistTitle', defaultMessage: 'Check artist and title' },
  checkArtist: { id: 'common.checkArtist', defaultMessage: 'Check artist' },
  songExists: { id: 'common.songExists', defaultMessage: 'A version of this song already exists in the library.' },
  password: { id: 'common.password', defaultMessage: 'password' },
  username: { id: 'common.username', defaultMessage: 'username' },
  displayName: { id: 'common.displayName', defaultMessage: 'display name' },
  nameInUseWarning: { id: 'common.nameInUseWarning', defaultMessage: 'Another user in the room is already using that name! Are you sure you want to keep it?' },
  confirmPassword: { id: 'common.confirmPassword', defaultMessage: 'confirm password' },
  clearSearch: { id: 'common.clearSearch', defaultMessage: 'Clear search' },
  guest: { id: 'common.guest', defaultMessage: 'Guest' },
  createRoom: { id: 'common.createRoom', defaultMessage: 'Create Room' },
  createUser: { id: 'common.createUser', defaultMessage: 'Create User' },
  users: { id: 'common.users', defaultMessage: 'Users' },
  dragToReorder: { id: 'common.dragToReorder', defaultMessage: 'Drag to Reorder' },
  errorInfo: { id: 'common.errorInfo', defaultMessage: 'Error Info' },
  info: { id: 'common.info', defaultMessage: 'Info' },
  providerIdLabel: { id: 'common.providerIdLabel', defaultMessage: 'Provider ID: ' },
  retry: { id: 'common.retry', defaultMessage: 'Retry' },
  statusLabel: { id: 'common.statusLabel', defaultMessage: 'Status: ' },
}
