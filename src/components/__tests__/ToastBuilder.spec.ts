import { mount } from '@vue/test-utils'
import ToastBuilder from '../ToastBuilder.vue'
import { createPinia, setActivePinia } from 'pinia'
import { describe, it, expect, beforeEach, jest } from '@jest/globals'

jest.mock('nanoid', () => ({
  nanoid: () => 'test-id-' + Math.random()
}))

import { useToastStore } from '../../stores/toast'

describe('ToastBuilder.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders the form elements', () => {
    const wrapper = mount(ToastBuilder)

    expect(wrapper.find('input[type="text"]').exists()).toBe(true)
    expect(wrapper.find('textarea').exists()).toBe(true)
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('adds a toast to the store when "Show Notification" is clicked', async () => {
    const wrapper = mount(ToastBuilder)
    const store = useToastStore()

    const titleInput = wrapper.find('input[type="text"]')
    await titleInput.setValue('Integration Test Title')

    const buttons = wrapper.findAll('button')
    const showButton = buttons.find(b => b.text().includes('Show')) || buttons[0]

    await showButton?.trigger('click')

    expect(store.toasts.length).toBe(1)
    expect(store.toasts[0]?.title).toBe('Integration Test Title')
  })
})