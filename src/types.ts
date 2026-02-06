export type NotificationType = 'info' | 'success' | 'error' | 'warning'

export type Position = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

export type AnimationType = 'fade' | 'slide' | 'bounce'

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
  animationType: AnimationType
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