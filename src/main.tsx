import React from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import store from './store/store'
import socket from 'lib/socket'
import AppRouter from 'lib/AppRouter'
import { connectSocket } from './store/modules/user'
import { fetchOwnRoom } from './store/modules/rooms'
import Persistor from 'store/Persistor'

Persistor.init(store, () => {
  // rehydration complete; open socket connection
  // if it looks like we have a valid session
  if (store.getState().user.userId !== null) {
    store.dispatch(connectSocket())

    socket.open()
  }
})

// seed the own room once the session is proven valid (socket auth):
// room-gated UI (QR/progress tabs) and room prefs live in rooms.entities,
// which is not persisted and is only fetched by the login/account pages
socket.on('connect', () => {
  const { userId, roomId } = store.getState().user

  if (userId !== null && typeof roomId === 'number') {
    store.dispatch(fetchOwnRoom())
  }
})

socket.on('reconnect_attempt', () => {
  store.dispatch(connectSocket())
})

// ========================================================
// Go!
// ========================================================
createRoot(document.getElementById('root'))
  .render(
    <React.StrictMode>
      <RouterProvider router={AppRouter} />
    </React.StrictMode>,
  )
