import { mount } from '@vue/test-utils'
import ToastContainer from '../ToastContainer.vue'
import Toast from '../Toast.vue'
import { createPinia, setActivePinia } from 'pinia'
import { describe, it, expect, beforeEach } from '@jest/globals'

jest.mock('nanoid', () => ({
  nanoid: () => 'test-id-' + Math.random()
}))

import { useToastStore } from '../../stores/toast'

describe('ToastContainer.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders nothing when store is empty', () => {
    const wrapper = mount(ToastContainer)
    expect(wrapper.findAllComponents(Toast).length).toBe(0)
  })

  it('renders toasts when they exist in store', async () => {
    const wrapper = mount(ToastContainer)
    const store = useToastStore()

    // Manually add toasts to the store state
    store.addToast({
      type: 'success',
      title: 'Toast 1',
      message: 'Msg 1',
      duration: 3000,
      position: 'top-right',
      showIcon: true,
      showCloseButton: true,
      backgroundColor: '#000000',
      textColor: '#ffffff',
      animationType: 'slide',
    })

    store.addToast({
      type: 'error',
      title: 'Toast 2',
      message: 'Msg 2',
      duration: 3000,
      position: 'bottom-left',
      showIcon: true,
      showCloseButton: true,
      backgroundColor: '#000000',
      textColor: '#ffffff',
      animationType: 'slide',
    })

    // Wait for Vue reactivity
    await wrapper.vm.$nextTick()

    // Should find 2 Toast components
    const toasts = wrapper.findAllComponents(Toast)
    expect(toasts.length).toBe(2)
  })
})