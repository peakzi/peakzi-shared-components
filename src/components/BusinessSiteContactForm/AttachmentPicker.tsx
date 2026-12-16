import { BusinessSiteHeading } from '../../internal/BusinessSiteHeading'
import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { FileImage, FileText, Film, Upload, X } from 'lucide-react'
import { Button } from '../Button'
import { Field } from '../Input'
import { ATTACHMENT_EXTENSIONS, ATTACHMENT_TYPES, MEGABYTE, attachmentKind, attachmentLimits, attachmentSignature, attachmentSize, type AttachmentKind } from './helpers/attachmentFiles'
import type { BusinessSiteContactFormAttachments } from './helpers/types'

interface SelectedAttachment { id: number; file: File; kind: AttachmentKind; url: string }
export interface AttachmentPickerProps { id: string; options: BusinessSiteContactFormAttachments; disabled: boolean; presentation?: 'dropzone' | 'tiles' }

function AttachmentPreview({ item }: { item: SelectedAttachment }) {
  const [unavailable, setUnavailable] = useState(false)
  if (item.kind === 'document') return <div className="pz-business-contact-form__attachment-document"><FileText aria-hidden="true" /><span>PDF</span></div>
  if (unavailable) return <div className="pz-business-contact-form__attachment-fallback">
    {item.kind === 'image' ? <FileImage aria-hidden="true" /> : <Film aria-hidden="true" />}
    <span>Preview unavailable for this file.</span>
  </div>
  return item.kind === 'image'
    ? <img src={item.url} alt={`Selected image: ${item.file.name}`} loading="lazy" onError={() => setUnavailable(true)} />
    : <video src={item.url} controls preload="metadata" playsInline aria-label={`Selected video: ${item.file.name}`} onError={() => setUnavailable(true)} />
}

/** Local file selection only; nothing is sent to storage or the lead API. */
export function AttachmentPicker({ id, options, disabled, presentation = 'dropzone' }: AttachmentPickerProps) {
  const limits = attachmentLimits(options)
  const tiles = presentation === 'tiles'
  const notice = options.notice?.trim() ?? (options.showPreviewNotice !== false ? 'Preview only — files stay on this device and are not sent with your request yet.' : '')
  const [items, setItems] = useState<SelectedAttachment[]>([])
  const [errors, setErrors] = useState<string[]>([])
  const [dragging, setDragging] = useState(false)
  const describedBy = [`${id}-limits`, notice && `${id}-notice`, errors.length && `${id}-errors`].filter(Boolean).join(' ')
  const input = useRef<HTMLInputElement>(null)
  const selected = useRef<SelectedAttachment[]>([])
  const nextId = useRef(0)
  const onFilesChange = useRef(options.onFilesChange)
  useEffect(() => { onFilesChange.current = options.onFilesChange }, [options.onFilesChange])
  // Register cleanup before input events can allocate previews, including an immediate close before paint.
  useLayoutEffect(() => () => {
    const previous = selected.current
    selected.current = []
    previous.forEach(item => { if (item.url) URL.revokeObjectURL(item.url) })
    if (previous.length) onFilesChange.current?.([])
  }, [])

  const counts = { image: limits.maxImages, video: limits.maxVideos, document: limits.maxQuotes }
  const sizes = { image: limits.maxImageSizeMB, video: limits.maxVideoSizeMB, document: limits.maxQuoteSizeMB }
  const enabledKinds = (['image', 'video', 'document'] as const).filter(kind => counts[kind] > 0)
  const mediaKinds = enabledKinds.filter(kind => kind !== 'document')
  const pdfEnabled = counts.document > 0
  const accept = enabledKinds.flatMap(kind => [...ATTACHMENT_TYPES[kind], ...ATTACHMENT_EXTENSIONS[kind].map(extension => `.${extension}`)]).join(',')
  const uploadKinds = enabledKinds.map(kind => ({ image: 'photos', video: 'videos', document: 'a quote' })[kind])
  const uploadLabel = `Add ${uploadKinds.length > 1 ? `${uploadKinds.slice(0, -1).join(', ')} or ${uploadKinds[uploadKinds.length - 1]}` : uploadKinds[0]}`
  const formats = enabledKinds.map(kind => ATTACHMENT_EXTENSIONS[kind].join(', ').toUpperCase()).join('; ')
  const kindNames = { image: 'image', video: 'video', document: 'PDF' }
  const limitText = enabledKinds.map(kind => `${counts[kind]} ${kind === 'image' ? 'photo' : kindNames[kind]}${counts[kind] === 1 ? '' : 's'} (${sizes[kind]} MB${counts[kind] > 1 ? ' each' : ''})`).join(' · ')
  const jobMedia = counts.image && counts.video ? 'photos or a video' : counts.image ? 'photos' : 'a video'
  const uploadDescription = mediaKinds.length
    ? pdfEnabled ? 'Show us the job or share a quote - we’ll try to beat the price.' : `Share ${jobMedia} for a more precise estimate.`
    : 'Share a quote—we’ll see if we can beat the price.'

  function publish(next: SelectedAttachment[]) {
    selected.current = next
    setItems(next)
    onFilesChange.current?.(next.map(item => item.file))
  }

  function choose(files: File[]) {
    if (disabled) return
    const next = [...selected.current]
    const messages: string[] = []
    for (const file of files) {
      const kind = attachmentKind(file)
      if (!kind || !enabledKinds.includes(kind)) {
        messages.push(`${file.name}: ${pdfEnabled ? 'choose a supported image, video or PDF.' : 'choose a supported image or video.'}`); continue
      }
      if (!Number.isFinite(file.size) || file.size <= 0) { messages.push(`${file.name}: this file is empty.`); continue }
      const maximum = sizes[kind]
      if (file.size > maximum * MEGABYTE) { messages.push(`${file.name}: choose a file no larger than ${maximum} MB.`); continue }
      if (next.some(item => attachmentSignature(item.file) === attachmentSignature(file))) { messages.push(`${file.name} is already selected.`); continue }
      const count = counts[kind]
      if (next.filter(item => item.kind === kind).length >= count) {
        messages.push(`You can select up to ${count} ${kindNames[kind]}${count === 1 ? '' : 's'}.`); continue
      }
      try { next.push({ id: nextId.current++, file, kind, url: kind === 'document' ? '' : URL.createObjectURL(file) }) }
      catch { messages.push(`${file.name}: we couldn't open a local preview. Please choose the file again.`) }
    }
    publish(next)
    setErrors([...new Set(messages)].slice(0, 3))
  }

  function onInput(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.currentTarget.files ?? [])
    event.currentTarget.value = ''
    choose(files)
  }
  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    event.stopPropagation()
    setDragging(false)
    choose(Array.from(event.dataTransfer.files))
  }
  function remove(itemId: number) {
    if (disabled) return
    const item = selected.current.find(entry => entry.id === itemId)
    if (item?.url) URL.revokeObjectURL(item.url)
    publish(selected.current.filter(entry => entry.id !== itemId))
    setErrors([])
  }

  if (!enabledKinds.length) return null
  return <div className="pz-business-contact-form__attachment-picker" data-presentation={presentation}>
    {tiles && <div className="pz-business-contact-form__attachment-intro">
      {options.showHeading !== false && <BusinessSiteHeading level={options.headingLevel} fallback="h3" className="pz-business-contact-form__attachment-title">Get a more precise estimate</BusinessSiteHeading>}
      <p>{uploadDescription}</p>
    </div>}
    <Field id={id} label={pdfEnabled ? 'Attachments (optional)' : 'Photos and video (optional)'} className="pz-business-contact-form__attachments">
      <div className="pz-business-contact-form__attachment-drop" data-dragging={dragging && !disabled}
        onDragOver={event => { event.preventDefault(); if (!disabled) setDragging(true) }}
        onDragLeave={() => setDragging(false)} onDrop={onDrop}>
        <input ref={input} id={id} type="file" name="attachments" multiple accept={accept} disabled={disabled}
          className="pz-business-contact-form__legend" aria-describedby={describedBy} onChange={event => onInput(event)} />
        {!tiles && <Upload aria-hidden="true" className="pz-business-contact-form__attachment-icon" />}
        <Button type="button" variant="secondary" className={tiles ? 'pz-business-contact-form__attachment-tile' : ''} disabled={disabled} aria-describedby={describedBy} onClick={() => input.current?.click()}>
          {tiles && <Upload aria-hidden="true" />}<span>{uploadLabel}</span>
        </Button>
        {!tiles && <><p id={`${id}-limits`}>Up to {limitText}. {formats}.</p><p className="pz-business-contact-form__attachment-drag-hint">You can also drag and drop files here.</p></>}
      </div>
      {errors.length > 0 && <div id={`${id}-errors`} className="pz-field__error" role="alert"><ul>{errors.map(message => <li key={message}>{message}</li>)}</ul></div>}
      {items.length > 0 && <ul className="pz-business-contact-form__attachment-list" aria-label="Selected files">
        {items.map(item => <li key={item.id} className="pz-business-contact-form__attachment">
          <div className="pz-business-contact-form__attachment-preview"><AttachmentPreview item={item} /></div>
          <div className="pz-business-contact-form__attachment-details"><span title={item.file.name}>{item.file.name}</span>{!tiles && <small>{attachmentSize(item.file.size)}</small>}</div>
          <Button type="button" variant={tiles ? 'icon' : 'ghost'} size="sm" disabled={disabled} onClick={() => remove(item.id)} aria-label={`Remove ${item.file.name}`}>{tiles ? <X aria-hidden="true" /> : 'Remove'}</Button>
        </li>)}
      </ul>}
      {tiles && <p id={`${id}-limits`} className="pz-business-contact-form__attachment-limits">Up to {limitText}</p>}
      <p role="status" aria-live="polite" className={tiles ? 'pz-business-contact-form__legend' : 'pz-business-contact-form__attachment-count'}>{items.length ? `${items.length} ${items.length === 1 ? 'file' : 'files'} selected` : 'No files selected'}</p>
      {notice && <p id={`${id}-notice`} role="note" className="pz-business-contact-form__attachment-notice">{notice}</p>}
    </Field>
  </div>
}
