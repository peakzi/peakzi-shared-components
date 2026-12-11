import type { BusinessSiteContactFormAttachments } from './types'

export type AttachmentKind = 'image' | 'video' | 'document'
export const ATTACHMENT_TYPES = {
  image: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'],
  video: ['video/mp4', 'video/webm', 'video/quicktime'],
  document: ['application/pdf'],
}
export const ATTACHMENT_EXTENSIONS = { image: ['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif'], video: ['mp4', 'webm', 'mov'], document: ['pdf'] }
export const MEGABYTE = 1024 * 1024

export function attachmentLimits(options: BusinessSiteContactFormAttachments) {
  const count = (value: number | undefined, fallback: number) => typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : fallback
  const size = (value: number | undefined, fallback: number) => typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : fallback
  return { maxImages: count(options.maxImages, 5), maxVideos: count(options.maxVideos, 1),
    maxImageSizeMB: size(options.maxImageSizeMB, 10), maxVideoSizeMB: size(options.maxVideoSizeMB, 50),
    maxQuotes: options.allowQuote === true ? 1 : 0, maxQuoteSizeMB: size(options.maxQuoteSizeMB, 10) }
}

export function attachmentLimitsKey(options: BusinessSiteContactFormAttachments) { return Object.values(attachmentLimits(options)).join(':') }

/** UI checks only; a future upload endpoint must validate file contents independently. */
export function attachmentKind(file: File): AttachmentKind | null {
  const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
  for (const kind of ['image', 'video', 'document'] as const) {
    if (ATTACHMENT_EXTENSIONS[kind].includes(extension) && (!file.type || ATTACHMENT_TYPES[kind].includes(file.type.toLowerCase()))) return kind
  }
  return null
}

export function attachmentSignature(file: File) { return [file.name, file.size, file.type, file.lastModified].join('\u0000') }
export function attachmentSize(bytes: number) { return bytes >= MEGABYTE ? `${(bytes / MEGABYTE).toFixed(1)} MB` : `${Math.max(1, Math.ceil(bytes / 1024))} KB` }
