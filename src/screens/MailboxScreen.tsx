import { useMemo, useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { MaterialIcon } from '../components/MaterialIcon';
import { AppScreen, MailboxCategory, MailboxEntry } from '../types';

type FilterValue = 'all' | MailboxCategory;

interface MailboxScreenProps {
  entries: MailboxEntry[];
  sentCount: number;
  onNavigate: (screen: AppScreen) => void;
  onDeleteEntry: (id: string) => void;
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'letter', label: '問答回音' },
  { value: 'tarot', label: '週三塔羅' },
  { value: 'story', label: '情境結局' },
];

function getBadgeStyle(tone: MailboxEntry['badgeTone']): string {
  switch (tone) {
    case 'secondary-soft':
      return 'bg-light-secondary-container text-light-on-secondary-container';
    case 'neutral':
      return 'bg-light-surface-container text-light-on-surface-variant';
    case 'primary-soft':
    default:
      return 'bg-light-surface-variant text-light-on-surface-variant';
  }
}

export function MailboxScreen({
  entries,
  sentCount,
  onNavigate,
  onDeleteEntry,
}: MailboxScreenProps) {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const visibleEntries = useMemo(() => {
    if (filter === 'all') return entries;
    return entries.filter((item) => item.category === filter);
  }, [entries, filter]);

  return (
    <div className="min-h-screen flex flex-col justify-between pb-24 anim-page-in">
      {/* Top Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
        <AppHeader
          sentCount={sentCount}
          onBrandClick={() => onNavigate('home')}
          onSentBadgeClick={() => setFilter('all')}
        />

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            MAILBOX ARCHIVE
          </span>
          <h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">
            信箱紀錄
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            所有寫給自己的問答卡片、秋日回音、週三塔羅與情境結局，都安靜地收在這裡。
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-page-margin flex flex-col gap-gutter-md flex-1">
        {/* Category Filter Controls */}
        <section aria-label="篩選紀錄類型" className="flex flex-wrap items-center gap-gutter-sm">
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.value)}
                className={`inline-flex items-center px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary ${
                  active
                    ? 'bg-light-secondary-container text-light-on-secondary-container border border-transparent'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60 hover:bg-light-surface-container'
                }`}
              >
                <span>{f.label}</span>
              </button>
            );
          })}
        </section>

        {/* Mailbox Cards List */}
        <section aria-label="歷史紀錄列表" className="flex flex-col gap-gutter-md">
          {visibleEntries.length === 0 ? (
            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/40 p-gutter-xl flex flex-col items-center text-center gap-gutter-sm">
              <MaterialIcon name="inbox" className="text-[32px] text-light-on-surface-variant/60" />
              <p className="font-headline text-title-md text-light-on-surface">
                這個分類還沒有紀錄
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                回到首頁寫一封信、抽一張塔羅，或完成一段情境故事吧。
              </p>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="mt-gutter-xs inline-flex items-center px-gutter-lg py-gutter-sm min-h-[40px] rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change"
              >
                回到首頁
              </button>
            </div>
          ) : (
            visibleEntries.map((item) => {
              const isConfirmingDelete = pendingDeleteId === item.id;
              return (
                <article
                  key={item.id}
                  className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/50 shadow-sm flex flex-col gap-gutter-sm"
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${getBadgeStyle(item.badgeTone)}`}
                    >
                      <MaterialIcon name={item.badgeIcon} className="text-[14px]" />
                      <span>{item.badgeLabel}</span>
                    </span>
                    <div className="flex items-center gap-gutter-xs">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {item.date}
                      </span>
                      {!isConfirmingDelete && (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(item.id)}
                          aria-label="移除這則紀錄"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant/60 hover:text-light-error hover:bg-light-surface-container-low transition-colors duration-state-change"
                        >
                          <MaterialIcon name="close" className="text-[16px]" />
                        </button>
                      )}
                    </div>
                  </header>

                  <h2 className="font-headline text-title-md text-light-on-surface text-balance">
                    {item.title}
                  </h2>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {item.content}
                  </p>

                  {item.echoText && (
                    <div className="rounded bg-light-surface-container-low border border-light-outline-variant/40 p-gutter-md flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-label text-label-sm text-light-primary">
                          {item.echoLabel ?? '秋日回音'}
                        </span>
                        {item.feeling && (
                          <span className="font-label text-label-sm text-light-secondary">
                            此刻感受：{item.feeling}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-md text-light-on-surface text-pretty">
                        {item.echoText}
                      </p>
                    </div>
                  )}

                  {isConfirmingDelete && (
                    <div className="pt-gutter-xs border-t border-light-outline-variant/30 flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        確定要移除這則紀錄嗎？
                      </span>
                      <div className="flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="px-gutter-md py-1.5 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm hover:bg-light-surface-container"
                        >
                          取消
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteEntry(item.id);
                            setPendingDeleteId(null);
                          }}
                          className="px-gutter-md py-1.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm hover:opacity-90"
                        >
                          移除
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </section>
      </main>

      <BottomNav activeScreen="mailbox" onNavigate={onNavigate} />
    </div>
  );
}
