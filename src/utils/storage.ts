import { INITIAL_MAILBOX_ENTRIES } from '../data/content';
import { MailboxEntry } from '../types';

const STORAGE_KEY = 'autumn_letter_mailbox_v1';

export function formatTodayDotDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

export function formatTodayHeaderDate(): { displayDate: string; wednesdayTag: string } {
  const now = new Date();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return {
    displayDate: `${m} 月 ${d} 日 · 秋日午後`,
    wednesdayTag: `WEDNESDAY · ${m}.${d}`,
  };
}

export function loadMailboxEntries(): MailboxEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return INITIAL_MAILBOX_ENTRIES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_MAILBOX_ENTRIES;
  } catch {
    return INITIAL_MAILBOX_ENTRIES;
  }
}

export function saveMailboxEntries(entries: MailboxEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export function countSentLetters(entries: MailboxEntry[]): number {
  const letters = entries.filter((e) => e.category === 'letter').length;
  return Math.max(3, letters + 1);
}
