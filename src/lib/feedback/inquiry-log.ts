import { createHash } from 'node:crypto'
import type { FeedbackRequest } from './schema'

export const MAX_INQUIRY_LOG_ENTRIES = 200

export interface InquiryReceipt {
  id: string
  category: FeedbackRequest['category']
  pagePath: string
  recordId?: string
  contactRef: string
  messageLength: number
  createdAt: string
}

const inquiryRingBuffer: InquiryReceipt[] = []
let receiptSequence = 0

function redactContactReference(replyEmail?: string): string {
  const clean = replyEmail?.trim().toLowerCase()
  if (!clean) return 'anonymous'
  return `sha256:${createHash('sha256').update(clean).digest('hex').slice(0, 16)}`
}

function safePagePath(pageUrl: string): string {
  try {
    return new URL(pageUrl).pathname || '/'
  } catch {
    return '/'
  }
}

export function recordLocalFeedbackInquiry(feedback: FeedbackRequest): InquiryReceipt {
  receiptSequence += 1
  const receipt: InquiryReceipt = {
    id: `inq_${Date.now()}_${receiptSequence}`,
    category: feedback.category,
    pagePath: safePagePath(feedback.pageUrl),
    ...(feedback.recordId ? { recordId: feedback.recordId } : {}),
    contactRef: redactContactReference(feedback.replyEmail),
    messageLength: Array.from(feedback.message).length,
    createdAt: new Date().toISOString(),
  }

  inquiryRingBuffer.push(receipt)
  if (inquiryRingBuffer.length > MAX_INQUIRY_LOG_ENTRIES) {
    inquiryRingBuffer.splice(0, inquiryRingBuffer.length - MAX_INQUIRY_LOG_ENTRIES)
  }
  return receipt
}

export function listLocalFeedbackInquiries(): readonly InquiryReceipt[] {
  return [...inquiryRingBuffer]
}

export function clearLocalFeedbackInquiries(): void {
  inquiryRingBuffer.length = 0
}
