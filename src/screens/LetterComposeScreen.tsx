import { useEffect, useRef, useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { MOOD_QUOTES } from '../data/content';
import { DailyPrompt } from '../types';
import { formatTodayDotDate } from '../utils/storage';

interface LetterComposeScreenProps {
  prompt: DailyPrompt;
  onBackHome: () => void;
  onLetterSent: (replyText: string) => void;
  onViewEcho: (replyText: string) => void;
}

export function LetterComposeScreen({
  prompt,
  onBackHome,
  onLetterSent,
  onViewEcho,
}: LetterComposeScreenProps) {
  const [stage, setStage] = useState<'compose' | 'sending' | 'quote'>('compose');
  const [replyText, setReplyText] = useState(prompt.defaultReply);
  const [quoteIndex, setQuoteIndex] = useState(MOOD_QUOTES.length - 1);
  const timerRef = useRef<number | null>(null);
  const todayDate = formatTodayDotDate();

  useEffect(() => {
    setReplyText(prompt.defaultReply);
    setStage('compose');
  }, [prompt]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const pickRandomQuote = () => {
    setQuoteIndex((prev) => {
      if (MOOD_QUOTES.length <= 1) return prev;
      let next = Math.floor(Math.random() * MOOD_QUOTES.length);
      if (next === prev) next = (next + 1) % MOOD_QUOTES.length;
      return next;
    });
  };

  const handleSendCard = () => {
    if (stage === 'sending') return;
    const trimmed = replyText.trim() || prompt.defaultReply;
    setReplyText(trimmed);
    setStage('sending');
    onLetterSent(trimmed);

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      pickRandomQuote();
      setStage('quote');
    }, 1550);
  };

  const handleJumpQuote = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const trimmed = replyText.trim() || prompt.defaultReply;
    setReplyText(trimmed);
    onLetterSent(trimmed);
    pickRandomQuote();
    setStage('quote');
  };

  const handleReset = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStage('compose');
  };

  const isQuoteStage = stage === 'quote';
  const isSending = stage === 'sending';

  return (
    <div className="min-h-screen flex flex-col justify-between pb-gutter-xl anim-page-in">
      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={isQuoteStage ? handleReset : onBackHome}
          aria-label={isQuoteStage ? '回到卡片' : '返回首頁'}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <MaterialIcon name="arrow_back" className="text-[20px]" />
        </button>

        <div className="flex flex-col items-center">
          <span className="font-label text-label-sm text-light-primary">
            {isQuoteStage ? '今日信箋 · 已寄出' : '今日信箋 · 1 / 2'}
          </span>
          <h1 className="font-headline text-title-md text-light-on-surface">
            {isQuoteStage ? '謝謝您的信件' : '寫在卡片上的回覆'}
          </h1>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="重置卡片"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <MaterialIcon name="replay" className="text-[20px]" />
        </button>
      </header>

      {/* Main Content */}
      <main className="px-page-margin flex flex-col gap-gutter-lg flex-1 justify-center">
        {!isQuoteStage ? (
          <div className="flex flex-col gap-gutter-lg">
            <section aria-labelledby="card-prompt-heading" className="flex flex-col gap-gutter-md">
              {/* Editable Postcard */}
              <article
                className={`bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/50 shadow-sm flex flex-col gap-gutter-md ${
                  isSending ? 'anim-slide-in' : ''
                }`}
              >
                <header className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm whitespace-nowrap">
                    <MaterialIcon name="edit_note" className="text-[14px]" />
                    <span>手寫明信片</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {todayDate}
                  </span>
                </header>

                <h2
                  id="card-prompt-heading"
                  className="font-headline text-headline-md text-light-on-surface text-balance"
                >
                  {prompt.question}
                </h2>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="card-reply-input"
                    className="font-label text-label-sm text-light-primary"
                  >
                    寫下此刻的回答（可直接編輯）
                  </label>
                  <textarea
                    id="card-reply-input"
                    rows={4}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    disabled={isSending}
                    placeholder="在卡片上寫下此刻最真實的感受..."
                    className="w-full rounded bg-light-surface-container-low border border-light-outline-variant/50 p-gutter-md font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:outline-none focus:ring-0"
                  />
                </div>
              </article>

              {/* Tactile Envelope Pocket */}
              <div
                className={`rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-gutter-md flex items-center justify-between gap-gutter-md ${
                  isSending ? 'anim-fly-away' : ''
                }`}
              >
                <div className="flex items-center gap-gutter-md">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-state-change ${
                      isSending
                        ? 'bg-light-primary text-light-on-primary anim-seal-press'
                        : 'bg-light-surface-variant text-light-primary'
                    }`}
                  >
                    <MaterialIcon
                      name={isSending ? 'mark_email_read' : 'drafts'}
                      className="text-[20px]"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline text-title-md text-light-on-surface">
                      {isSending ? '已封蠟寄出' : '秋日信封已敞開'}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {isSending
                        ? '正在飛往你的秋日信箱…'
                        : '寄出後將滑入信封並送往回音箱'}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Action Buttons */}
            <section aria-label="寄出操作" className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleSendCard}
                disabled={isSending}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-all duration-state-change ease-state-change disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <MaterialIcon name="send" className="text-[18px]" />
                <span>{isSending ? '正在封蠟寄出…' : '封蠟寄出這張卡片'}</span>
              </button>

              <button
                type="button"
                onClick={handleJumpQuote}
                disabled={isSending}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-all duration-state-change ease-state-change disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span>直接查看寄出後小語</span>
              </button>
            </section>
          </div>
        ) : (
          /* Step 2: Thank You + Mood Quote View */
          <div className="flex flex-col gap-gutter-lg anim-page-in">
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant/40 p-gutter-lg flex flex-col items-center gap-gutter-sm">
              <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm">
                <MaterialIcon name="mark_email_read" className="text-[24px]" filled />
              </div>
              <span className="font-headline text-title-md text-light-on-surface">
                謝謝您的信件
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant text-center">
                信件已好好收下，回音會在稍晚安靜送達
              </span>
            </div>

            <article className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
                  <MaterialIcon name="spa" className="text-[14px]" />
                  <span>今日心情小語</span>
                </span>
                <button
                  type="button"
                  onClick={pickRandomQuote}
                  className="font-label text-label-sm text-light-primary hover:underline whitespace-nowrap"
                >
                  換一句小語
                </button>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                {MOOD_QUOTES[quoteIndex]}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                把不安交給這張卡片之後，今天剩下的時間，就先輕輕地留給自己吧。
              </p>
            </article>

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => onViewEcho(replyText)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-all duration-state-change ease-state-change"
              >
                <MaterialIcon name="drafts" className="text-[18px]" />
                <span>拆開收到的回音信件</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-all duration-state-change ease-state-change"
              >
                <span>再寫一張問答卡片</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
