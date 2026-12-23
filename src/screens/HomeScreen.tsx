import { useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { MaterialIcon } from '../components/MaterialIcon';
import { HERO_IMAGE_PATH } from '../data/content';
import { AppScreen, DailyPrompt, MailboxEntry } from '../types';
import { formatTodayHeaderDate } from '../utils/storage';

interface HomeScreenProps {
  prompt: DailyPrompt;
  sentCount: number;
  latestLetter?: MailboxEntry;
  onRefreshPrompt: () => void;
  onWriteLetter: () => void;
  onOpenScenario: (scenarioIndex: number) => void;
  onNavigate: (screen: AppScreen) => void;
}

export function HomeScreen({
  prompt,
  sentCount,
  latestLetter,
  onRefreshPrompt,
  onWriteLetter,
  onOpenScenario,
  onNavigate,
}: HomeScreenProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const { displayDate } = formatTodayHeaderDate();

  return (
    <div className="min-h-screen flex flex-col justify-between pb-24 anim-page-in">
      {/* Top Header & Greeting */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
        <AppHeader
          sentCount={sentCount}
          onBrandClick={() => onNavigate('home')}
          onSentBadgeClick={() => onNavigate('mailbox')}
        />

        {/* Hero Illustration & Gentle Greeting */}
        <div className="flex flex-col gap-gutter-md">
          <div className="rounded-lg overflow-hidden border border-light-outline-variant/40 bg-light-surface-container-low relative h-44">
            {heroImgFailed ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-gutter-xs bg-gradient-to-br from-light-surface-variant/60 via-light-surface-container-low to-light-secondary-container/40 text-light-on-surface-variant">
                <MaterialIcon name="local_post_office" className="text-[36px] text-light-primary" />
                <span className="font-headline text-label-lg text-light-on-surface">秋日午後信箋</span>
              </div>
            ) : (
              <img
                src={HERO_IMAGE_PATH}
                alt="暖秋午後桌上擺放著火漆封蠟的米色信封、乾燥楓葉與溫熱茶杯"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-44 object-cover"
              />
            )}
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {displayDate}
            </span>
            <h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">
              今天心裡安靜嗎？
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content Stack */}
      <main className="px-page-margin flex flex-col gap-gutter-lg">
        {/* 1. Today's Q&A Postcard */}
        <section aria-labelledby="section-daily-letter" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2
              id="section-daily-letter"
              className="font-label text-label-sm text-light-on-surface-variant"
            >
              今日信箋 · 卡片問答
            </h2>
            <button
              type="button"
              onClick={onRefreshPrompt}
              aria-label="換一張問答題卡"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <MaterialIcon name="refresh" className="text-[20px]" />
            </button>
          </div>

          <article className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">{prompt.tag}</span>
              <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                {prompt.question}
              </h3>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              把此刻的念頭寫在卡片上，寄出後讓情緒慢慢沉澱。
            </p>
            <footer className="pt-gutter-xs flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={onWriteLetter}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-all duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap"
              >
                <MaterialIcon name="edit_note" className="text-[18px]" />
                <span>寫下這封信</span>
              </button>
              <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                約 2 分鐘
              </span>
            </footer>
          </article>
        </section>

        {/* 2. Scenario Branching Game Card */}
        <section aria-labelledby="section-scenario-game" className="flex flex-col gap-gutter-sm">
          <h2
            id="section-scenario-game"
            className="font-label text-label-sm text-light-on-surface-variant"
          >
            情境練習 · 走向不同結局
          </h2>

          <button
            type="button"
            onClick={() => onOpenScenario(1)}
            className="w-full text-left bg-light-surface-container-low text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/40 hover:bg-light-surface-container active:scale-[0.99] transition-all duration-state-change ease-state-change flex flex-col gap-gutter-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            <header className="w-full flex items-center justify-between gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
                <MaterialIcon name="fork_right" className="text-[14px]" />
                <span>3 個可能結局</span>
              </span>
              <MaterialIcon name="arrow_forward" className="text-light-secondary text-[20px]" />
            </header>
            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              <h3 className="font-headline text-title-lg text-light-on-surface">
                《深夜的已讀不回》
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                面對突如其來的沉默，你的每次回應都會悄悄改變這段對話的走向。
              </p>
            </div>
          </button>
        </section>

        {/* 3. Wednesday Tarot Day Card */}
        <section aria-labelledby="section-wednesday-tarot" className="flex flex-col gap-gutter-sm">
          <h2
            id="section-wednesday-tarot"
            className="font-label text-label-sm text-light-on-surface-variant"
          >
            週三限定 · 關係塔羅
          </h2>

          <button
            type="button"
            onClick={() => onNavigate('tarot')}
            className="w-full text-left bg-light-surface-container-low text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/40 hover:bg-light-surface-container active:scale-[0.99] transition-all duration-state-change ease-state-change flex flex-col gap-gutter-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <header className="w-full flex items-center justify-between gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm whitespace-nowrap">
                <MaterialIcon name="auto_awesome" className="text-[14px]" />
                <span>花瓣展開牌陣</span>
              </span>
              <MaterialIcon name="arrow_forward" className="text-light-primary text-[20px]" />
            </header>
            <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
              <h3 className="font-headline text-title-lg text-light-on-surface">星期三塔羅日</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                憑直覺從展開的牌陣中選一張，領取今日的關係指引與週三小練習。
              </p>
            </div>
          </button>
        </section>

        {/* 4. Recent Mailbox Note */}
        <section aria-labelledby="section-recent-mail" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2
              id="section-recent-mail"
              className="font-label text-label-sm text-light-on-surface-variant"
            >
              近期信箱紀錄
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('mailbox')}
              className="font-label text-label-sm text-light-primary hover:underline whitespace-nowrap"
            >
              查看全部
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('mailbox')}
            className="w-full text-left bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/40 shadow-sm hover:bg-light-surface-container-low/60 transition-colors duration-state-change flex flex-col gap-gutter-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <header className="w-full flex items-center justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-md text-light-on-surface">
                {latestLetter?.title ?? '給自己的安心回信'}
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
                {latestLetter?.date ?? '2026.12.01'}
              </span>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {latestLetter?.content ?? '「其實我擔心的不是他沒有馬上回，而是自己是不是不夠重要。」'}
            </p>
          </button>
        </section>
      </main>

      <BottomNav activeScreen="home" onNavigate={onNavigate} />
    </div>
  );
}
