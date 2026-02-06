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

    // Check for core inputs
    expect(wrapper.find('input[type="text"]').exists()).toBe(true) // Title input
    expect(wrapper.find('textarea').exists()).toBe(true) // Message input
    expect(wrapper.find('button').exists()).toBe(true) // Submit button
  })

  it('adds a toast to the store when "Show Notification" is clicked', async () => {
    const wrapper = mount(ToastBuilder)
    const store = useToastStore()

    // Spy on the addToast action
    // Note: In Pinia, we can just check the state directly after action

    // 1. Simulate user typing in title
    const titleInput = wrapper.find('input[type="text"]')
    // Ideally find by placeholder or label if you have multiple text inputs
    await titleInput.setValue('Integration Test Title')

    // 2. Find and click the main button
    // Assuming the "Show Notification" button is the primary one or has specific text
    const buttons = wrapper.findAll('button')
    const showButton = buttons.find(b => b.text().includes('Show')) || buttons[0]

    await showButton?.trigger('click')

    // 3. Assert store was updated
    expect(store.toasts.length).toBe(1)
    expect(store.toasts[0]?.title).toBe('Integration Test Title')
  })
})