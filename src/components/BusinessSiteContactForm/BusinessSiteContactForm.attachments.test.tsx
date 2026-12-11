import { StrictMode } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { BusinessSiteContactForm } from './BusinessSiteContactForm'
import type { BusinessSiteContactFormFields } from './helpers/types'

const NativeURL = URL
const createObjectURL = vi.fn(), revokeObjectURL = vi.fn()
const optional: BusinessSiteContactFormFields = Object.fromEntries(['fullName', 'phone', 'address', 'email', 'description', 'consent'].map(field => [field, { required: false }]))
const image = (name = 'leak.jpg') => new File(['image'], name, { type: 'image/jpeg', lastModified: 123 })
const video = (name = 'leak.mp4') => new File(['video'], name, { type: 'video/mp4', lastModified: 123 })
const props = { consentText: 'Business contact terms.', fields: optional, onSubmit: vi.fn(), attachments: {} }
const picker = () => screen.getByLabelText('Photos and video (optional)') as HTMLInputElement
const choose = (...files: File[]) => fireEvent.change(picker(), { target: { files } })

beforeEach(() => {
  createObjectURL.mockReset().mockImplementation(() => `blob:preview-${createObjectURL.mock.calls.length}`)
  revokeObjectURL.mockReset()
  vi.stubGlobal('URL', Object.assign(class extends NativeURL {}, { createObjectURL, revokeObjectURL }))
})
afterEach(() => { vi.unstubAllGlobals() })

describe('local contact form attachments', () => {
  it('remains opt-in for shared-library consumers', () => {
    render(<BusinessSiteContactForm consentText={props.consentText} onSubmit={() => {}} />)
    expect(screen.queryByLabelText('Photos and video (optional)')).not.toBeInTheDocument()
  })

  it('previews images and videos locally and exposes optional local selection callbacks', () => {
    const onFilesChange = vi.fn(), photo = image(), clip = video()
    render(<BusinessSiteContactForm {...props} attachments={{ onFilesChange }} />)
    expect(picker()).toHaveAttribute('multiple')
    expect(picker().accept).toContain('video/mp4')
    expect(picker().accept).not.toContain('image/svg+xml')
    choose(photo, clip)
    expect(screen.getByRole('img', { name: 'Selected image: leak.jpg' })).toHaveAttribute('src', 'blob:preview-1')
    const player = screen.getByLabelText('Selected video: leak.mp4')
    expect(player).toHaveAttribute('controls')
    expect(player).toHaveAttribute('preload', 'metadata')
    expect(player).not.toHaveAttribute('autoplay')
    expect(screen.getByText('2 files selected')).toBeInTheDocument()
    expect(screen.getByText(/files stay on this device/)).toBeInTheDocument()
    expect(onFilesChange).toHaveBeenLastCalledWith([photo, clip])
  })

  it('releases removed previews and lets the same file be selected again', () => {
    const photo = image()
    render(<BusinessSiteContactForm {...props} />)
    choose(photo)
    fireEvent.click(screen.getByRole('button', { name: 'Remove leak.jpg' }))
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview-1')
    expect(screen.getByText('No files selected')).toBeInTheDocument()
    expect(picker().value).toBe('')
    choose(photo)
    expect(screen.getByRole('img')).toHaveAttribute('src', 'blob:preview-2')
  })

  it('releases every URL and clears the callback on unmount, including in StrictMode', () => {
    const onFilesChange = vi.fn()
    const { unmount } = render(<StrictMode><BusinessSiteContactForm {...props} attachments={{ onFilesChange }} /></StrictMode>)
    choose(image(), video())
    expect(createObjectURL).toHaveBeenCalledTimes(2)
    unmount()
    expect(revokeObjectURL).toHaveBeenCalledTimes(2)
    expect(onFilesChange).toHaveBeenLastCalledWith([])
  })

  it('clears local selections when limits change while preserving contact details', () => {
    const { rerender } = render(<BusinessSiteContactForm {...props} attachments={{ maxImages: 2 }} />)
    fireEvent.change(screen.getByLabelText(/Full name/), { target: { value: 'Draft Name' } })
    choose(image())
    rerender(<BusinessSiteContactForm {...props} attachments={{ maxImages: 1 }} />)
    expect(screen.getByText('No files selected')).toBeInTheDocument()
    expect(screen.getByLabelText(/Full name/)).toHaveValue('Draft Name')
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview-1')
  })

  it('releases selections when the attachment UI is hidden', () => {
    const { rerender } = render(<BusinessSiteContactForm {...props} />)
    choose(image())
    rerender(<BusinessSiteContactForm consentText={props.consentText} fields={optional} onSubmit={props.onSubmit} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:preview-1')
  })

  it('supports drag-and-drop with the same selection rules', () => {
    const { container } = render(<BusinessSiteContactForm {...props} />)
    fireEvent.drop(container.querySelector('.pz-business-contact-form__attachment-drop')!, { dataTransfer: { files: [image(), video()] } })
    expect(screen.getByText('2 files selected')).toBeInTheDocument()
  })

  it('ignores selection and removal while disabled', () => {
    const { rerender, container } = render(<BusinessSiteContactForm {...props} />)
    choose(image())
    rerender(<BusinessSiteContactForm {...props} disabled />)
    expect(screen.getByRole('button', { name: 'Remove leak.jpg' })).toBeDisabled()
    fireEvent.change(picker(), { target: { files: [video()] } })
    fireEvent.drop(container.querySelector('.pz-business-contact-form__attachment-drop')!, { dataTransfer: { files: [video()] } })
    expect(createObjectURL).toHaveBeenCalledTimes(1)
    expect(screen.getByText('1 file selected')).toBeInTheDocument()
  })

  it.each([
    ['markup.svg', 'image/svg+xml', 5, 'supported image or video'],
    ['script.html', 'text/html', 5, 'supported image or video'],
    ['wrong.mp4', 'image/jpeg', 5, 'supported image or video'],
    ['empty.jpg', 'image/jpeg', 0, 'file is empty'],
    ['large.jpg', 'image/jpeg', 11 * 1024 * 1024, 'no larger than 10 MB'],
    ['large.mp4', 'video/mp4', 51 * 1024 * 1024, 'no larger than 50 MB'],
  ])('rejects %s without creating a preview', (name, type, size, message) => {
    render(<BusinessSiteContactForm {...props} />)
    const file = new File(['x'], name, { type })
    Object.defineProperty(file, 'size', { value: size })
    choose(file)
    expect(screen.getByRole('alert')).toHaveTextContent(message)
    expect(createObjectURL).not.toHaveBeenCalled()
  })

  it('enforces independent image/video counts and avoids duplicate files', () => {
    render(<BusinessSiteContactForm {...props} attachments={{ maxImages: 1, maxVideos: 1 }} />)
    const photo = image()
    choose(photo, photo, image('second.jpg'), video(), video('second.mp4'))
    expect(screen.getByText('2 files selected')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('already selected')
    expect(screen.getByRole('alert')).toHaveTextContent('up to 1 image.')
    expect(screen.getByRole('alert')).toHaveTextContent('up to 1 video.')
    expect(createObjectURL).toHaveBeenCalledTimes(2)
  })

  it('shows a removable fallback when the browser cannot decode selected media', () => {
    render(<BusinessSiteContactForm {...props} />)
    choose(image(), video())
    fireEvent.error(screen.getByRole('img'))
    fireEvent.error(screen.getByLabelText('Selected video: leak.mp4'))
    expect(screen.getAllByText('Preview unavailable for this file.')).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Remove leak.mp4' })).toBeEnabled()
  })

  it('keeps files out of submission values and releases them on success/reset', async () => {
    const onSubmit = vi.fn()
    render(<BusinessSiteContactForm {...props} onSubmit={onSubmit} />)
    choose(image(), video())
    fireEvent.click(screen.getByRole('button', { name: 'Send request' }))
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Request sent' })).toBeInTheDocument())
    expect(onSubmit.mock.calls[0]![0]).toEqual({ fullName: '', phone: '', address: '', email: '', description: '', consent: false })
    expect(Object.keys(onSubmit.mock.calls[0]![1])).toEqual(['signal', 'consentText'])
    await waitFor(() => expect(revokeObjectURL).toHaveBeenCalledTimes(2))
    fireEvent.click(screen.getByRole('button', { name: 'Send another request' }))
    expect(screen.getByText('No files selected')).toBeInTheDocument()
  })

  it('can disable either media kind or the complete picker', () => {
    const { rerender } = render(<BusinessSiteContactForm {...props} attachments={{ maxImages: 0 }} />)
    expect(picker().accept).not.toContain('image/jpeg')
    choose(image())
    expect(screen.getByRole('alert')).toHaveTextContent('supported image or video')
    rerender(<BusinessSiteContactForm {...props} attachments={{ maxImages: 0, maxVideos: 0 }} />)
    expect(screen.queryByLabelText('Photos and video (optional)')).not.toBeInTheDocument()
  })
})
