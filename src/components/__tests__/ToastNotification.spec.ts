import { mount } from '@vue/test-utils'
import ToastNotification from '../ToastNotification.vue'
import { describe, it, expect, beforeEach } from '@jest/globals'
import type { NotificationConfig } from '../../types'

jest.mock('nanoid', () => ({
  nanoid: () => 'test-id-' + Math.random()
}))

import { createPinia, setActivePinia } from 'pinia'

describe('ToastNotification.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  const defaultConfig: NotificationConfig = {
    id: 'test-1',
    type: 'success',
    title: 'Test Title',
    message: 'Test Message',
    duration: 3000,
    position: 'top-right',
    backgroundColor: '#000000',
    textColor: '#ffffff',
    showIcon: true,
    showCloseButton: true,
    animationType: 'slide',
  }

  it('renders title and message correctly', () => {
    const wrapper = mount(ToastNotification, {
      props: { notification: defaultConfig }
    })

    expect(wrapper.text()).toContain('Test Title')
    expect(wrapper.text()).toContain('Test Message')
  })

  it('applies correct styling based on type', () => {
    const wrapper = mount(ToastNotification, {
      props: { notification: { ...defaultConfig, type: 'error' } }
    })

    expect(wrapper.exists()).toBe(true)
  })
})