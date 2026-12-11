import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { BusinessSiteContactForm } from './BusinessSiteContactForm'
import type { BusinessSiteContactFormFields, BusinessSiteContactFormValues } from './helpers/types'

const consentText = 'Contact terms for Example Services.'
const initialValues = { fullName: 'Jordan Smith', phone: '5125550123', address: '123 Main Street', email: 'test@example.com', description: 'A leaking tap' }
const labels = { fullName: /Full name/, phone: /Phone number/, address: /Service address/, email: /Email address/, description: /How can we help/ }
const optional: BusinessSiteContactFormFields = Object.fromEntries(['fullName', 'phone', 'address', 'email', 'description', 'consent'].map(field => [field, { required: false }]))

describe('contact form field configuration', () => {
  it.each(['fullName', 'phone', 'address', 'email', 'description'] as const)('omits hidden %s and clears its prefilled value in submission', async field => {
    const onSubmit = vi.fn()
    const validate = vi.fn()
    render(<BusinessSiteContactForm consentText={consentText} onSubmit={onSubmit} initialValues={initialValues}
      fields={{ [field]: { visible: false, required: true } }} phoneValidation={field === 'phone' ? { validate } : undefined} />)
    expect(screen.queryByLabelText(labels[field])).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.submit(screen.getByRole('form'))
    await waitFor(() => expect(onSubmit).toHaveBeenCalled())
    expect(onSubmit.mock.calls[0]![0][field]).toBe('')
    if (field === 'phone') expect(validate).not.toHaveBeenCalled()
  })

  it('allows empty optional fields without calling phone validation', async () => {
    const onSubmit = vi.fn(), validate = vi.fn()
    render(<BusinessSiteContactForm consentText={consentText} onSubmit={onSubmit} fields={optional} phoneValidation={{ validate }} />)
    expect(screen.queryByText(/Fields marked/)).not.toBeInTheDocument()
    expect(screen.getByRole('checkbox')).not.toBeRequired()
    expect(screen.getByRole('button', { name: 'Send request' })).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Send request' }))
    await waitFor(() => expect(onSubmit).toHaveBeenCalled())
    expect(onSubmit.mock.calls[0]![0]).toEqual({ fullName: '', phone: '', address: '', email: '', description: '', consent: false })
    expect(validate).not.toHaveBeenCalled()
  })

  it('still validates a non-empty optional phone and email', async () => {
    const validate = vi.fn().mockResolvedValue('This number cannot receive calls.')
    render(<BusinessSiteContactForm consentText={consentText} onSubmit={() => {}} fields={optional} phoneValidation={{ validate }} />)
    fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: 'bad-email' } })
    fireEvent.blur(screen.getByLabelText(/Email address/))
    expect(screen.getByLabelText(/Email address/)).toHaveAccessibleDescription('Please check this email address.')
    fireEvent.change(screen.getByLabelText(/Phone number/), { target: { value: '5125550123' } })
    await waitFor(() => expect(screen.getByLabelText(/Phone number/)).toHaveAccessibleDescription('This number cannot receive calls.'))
    expect(screen.getByRole('button', { name: 'Send request' })).toBeDisabled()
  })

  it.each(['email', 'description'] as const)('supports required %s, including its label and submit guard', async field => {
    const onSubmit = vi.fn()
    render(<BusinessSiteContactForm consentText={consentText} onSubmit={onSubmit} fields={{ [field]: { required: true } }}
      initialValues={{ ...initialValues, [field]: '' }} />)
    const input = screen.getByLabelText(labels[field])
    expect(input).toBeRequired()
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.submit(screen.getByRole('form'))
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.change(input, { target: { value: initialValues[field] } })
    fireEvent.submit(screen.getByRole('form'))
    await waitFor(() => expect(onSubmit).toHaveBeenCalled())
  })

  it('can explicitly show and require email in a compact form', () => {
    render(<BusinessSiteContactForm consentText={consentText} onSubmit={() => {}} appearance={{ density: 'compact' }}
      fields={{ email: { visible: true, required: true } }} />)
    expect(screen.getByLabelText(/Email address/)).toBeRequired()
  })

  it('supports hidden consent without inventing an acknowledgement', async () => {
    const onSubmit = vi.fn()
    render(<BusinessSiteContactForm consentText="" onSubmit={onSubmit} fields={{ consent: { visible: false } }} initialValues={initialValues} />)
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    fireEvent.submit(screen.getByRole('form'))
    await waitFor(() => expect(onSubmit).toHaveBeenCalled())
    expect(onSubmit.mock.calls[0]![0].consent).toBe(false)
    expect(onSubmit.mock.calls[0]![1].consentText).toBe('')
  })

  it('clears stale required errors when rules change and preserves other draft values', () => {
    const { rerender } = render(<BusinessSiteContactForm consentText={consentText} onSubmit={() => {}} fields={optional} />)
    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Draft Name' } })
    rerender(<BusinessSiteContactForm consentText={consentText} onSubmit={() => {}} fields={{ ...optional, email: { required: true } }} />)
    fireEvent.submit(screen.getByRole('form'))
    expect(screen.getByLabelText(/Email address/)).toHaveAttribute('aria-invalid', 'true')
    rerender(<BusinessSiteContactForm consentText={consentText} onSubmit={() => {}} fields={optional} />)
    expect(screen.getByLabelText(/Full name/)).toHaveValue('Draft Name')
    expect(screen.getByRole('button', { name: 'Send request' })).toBeEnabled()
  })

  it('aborts a live phone check when the phone is hidden and ignores its stale result', async () => {
    let signal!: AbortSignal
    let resolve!: (message: string) => void
    const validate = vi.fn((_phone: string, context: { signal: AbortSignal }) => {
      signal = context.signal
      return new Promise<string>((done) => { resolve = done })
    })
    const props = { consentText, onSubmit: vi.fn(), fields: optional, phoneValidation: { validate } }
    const { rerender } = render(<BusinessSiteContactForm {...props} />)
    fireEvent.change(screen.getByLabelText(/Phone number/), { target: { value: '5125550123' } })
    await waitFor(() => expect(validate).toHaveBeenCalled())
    rerender(<BusinessSiteContactForm {...props} fields={{ ...optional, phone: { visible: false } }} />)
    expect(signal.aborted).toBe(true)
    await act(async () => { resolve('Stale phone error') })
    expect(screen.queryByText('Stale phone error')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send request' })).toBeEnabled()
  })

  it('keeps semantically identical configuration updates from aborting a submission', async () => {
    let signal!: AbortSignal
    let resolve!: () => void
    const onSubmit = vi.fn((_values: BusinessSiteContactFormValues, context: { signal: AbortSignal }) => {
      signal = context.signal
      return new Promise<void>((done) => { resolve = done })
    })
    const { rerender } = render(<BusinessSiteContactForm consentText={consentText} onSubmit={onSubmit} fields={{ ...optional }} />)
    fireEvent.submit(screen.getByRole('form'))
    rerender(<BusinessSiteContactForm consentText={consentText} onSubmit={onSubmit} fields={{ ...optional }} />)
    expect(signal.aborted).toBe(false)
    await act(async () => { resolve() })
    expect(screen.getByRole('heading', { name: 'Request sent' })).toBeVisible()
  })

  it('aborts an active submission when its field rules actually change', async () => {
    let signal!: AbortSignal
    let resolve!: () => void
    const onSubmit = (_values: BusinessSiteContactFormValues, context: { signal: AbortSignal }) => {
      signal = context.signal
      return new Promise<void>((done) => { resolve = done })
    }
    const { rerender } = render(<BusinessSiteContactForm consentText={consentText} onSubmit={onSubmit} fields={optional} />)
    fireEvent.submit(screen.getByRole('form'))
    rerender(<BusinessSiteContactForm consentText={consentText} onSubmit={onSubmit} fields={{ ...optional, address: { visible: false } }} />)
    expect(signal.aborted).toBe(true)
    await act(async () => { resolve() })
    expect(screen.getByRole('form')).toBeVisible()
  })

  it('surfaces hidden backend field errors in the form feedback', async () => {
    render(<BusinessSiteContactForm consentText={consentText} fields={{ address: { visible: false } }} initialValues={initialValues}
      onSubmit={() => ({ success: false, fieldErrors: { address: 'Address is required by this backend.' } })} />)
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.submit(screen.getByRole('form'))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Address is required by this backend.'))
  })
})
