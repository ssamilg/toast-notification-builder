export type NotificationType = 'info' | 'success' | 'error' | 'warning'

export type Position = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export interface NotificationConfig {
  id: string
  type: NotificationType
  title: string
  message: string
  duration: number
  position: Position
  backgroundColor: string
  textColor: string
  showIcon: boolean
  showCloseButton: boolean
}

export interface Preset {
  id: string
  name: string
  config: Omit<NotificationConfig, 'id'>
  createdAt: number
}

export interface ActiveNotification extends NotificationConfig {
  createdAt: string
}