// Task 1: Redux Store for notifications
// Task 2: Actions — addNotification, removeNotification
// Task 3: Reducer — notificationsSlice

import { createSlice } from '@reduxjs/toolkit'

let nextId = 1

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: [],
  },
  reducers: {
    // Action: Add Notification
    addNotification: (state, action) => {
      const { message, type = 'info', title = '' } = action.payload
      state.items.push({
        id: nextId++,
        message,
        type,   // 'info' | 'success' | 'warning' | 'error'
        title,
        timestamp: new Date().toISOString(),
      })
    },
    // Action: Remove Notification
    removeNotification: (state, action) => {
      state.items = state.items.filter((n) => n.id !== action.payload)
    },
    // Clear all
    clearAll: (state) => {
      state.items = []
    },
  },
})

export const { addNotification, removeNotification, clearAll } =
  notificationsSlice.actions

export default notificationsSlice.reducer
