import { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { TarotArtwork } from '../components/TarotArtwork';
import { TAROT_POOL } from '../data/content';
import { TarotCard } from '../types';
import { formatTodayHeaderDate } from '../utils/storage';

interface TarotScreenProps {
  onBackHome: () => void;
  onSaveTarot: (card: TarotCard) => void;
}

const TOTAL_FAN_CARDS = 11;

export function TarotScreen({ onBackHome, onSaveTarot }: TarotScreenProps) {
  const [fanSeed, setFanSeed] = useState(0);
  const [drawnCard, setDrawnCard] = useState<TarotCard | null>(null);
  const [saved, setSaved] = useState(false);
  const { wednesdayTag } = formatTodayHeaderDate();

  const handleDrawCard = () => {
    const picked = TAROT_POOL[Math.floor(Math.random() * TAROT_POOL.length)];
    setDrawnCard(picked);
    setSaved(false);
  };

  const handleReset = () => {
    setDrawnCard(null);
    setSaved(false);
    setFanSeed((s) => s + 1);
  };

  const handleSave = () => {
    if (!drawnCard) return;
    onSaveTarot(drawnCard);
    setSaved(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between pb-gutter-xl anim-page-in">
      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={onBackHome}
          aria-label="返回首頁"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <MaterialIcon name="arrow_back" className="text-[20px]" />
        </button>

        <div className="flex flex-col items-center">
          <span className="font-label text-label-sm text-light-primary">週三限定 · 關係指引</span>
          <h1 className="font-headline text-title-md text-light-on-surface">星期三塔羅日</h1>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="重新展開牌陣"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <MaterialIcon name="replay" className="text-[20px]" />
        </button>
      </header>

      {/* Main Content */}
      <main className="px-page-margin flex flex-col gap-gutter-lg flex-1 justify-center">
        {/* Intro Prompt */}
        <section className="flex flex-col items-center text-center gap-gutter-xs">
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {wednesdayTag}
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
            靜下心想著這段關係，從花瓣牌陣中任選一張
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            整疊牌已為你像花朵般展開，憑直覺輕觸其中一張，翻開今天的關係訊息。
          </p>
        </section>

        {!drawnCard ? (
          /* Flower Fan Tarot Deck Stage */
          <section aria-label="展開的塔羅牌陣" className="flex flex-col items-center gap-gutter-md">
            <div
              key={fanSeed}
              className="relative w-full h-64 overflow-hidden rounded-xl bg-light-surface-container-low border border-light-outline-variant/40"
            >
              {Array.from({ length: TOTAL_FAN_CARDS }, (_, i) => {
                const offset = i - Math.floor(TOTAL_FAN_CARDS / 2);
                const angle = offset * 8.5;
                const dropY = Math.abs(offset) * Math.abs(offset) * 1.1;
                const isSage = i % 2 === 1;

                return (
                  <button
                    key={i}
                    type="button"
                    aria-label={`抽取第 ${i + 1} 張塔羅牌`}
                    onClick={handleDrawCard}
                    className="tarot-fan-card rounded bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-1.5 flex flex-col items-center justify-between focus-visible:outline-2 focus-visible:outline-light-primary cursor-pointer"
                    style={
                      {
                        '--fan-angle': `${angle}deg`,
                        '--fan-y': `${dropY}px`,
                        '--fan-delay': `${i * 35}ms`,
                        zIndex: i + 1,
                      } as React.CSSProperties
                    }
                  >
                    <div
                      className={`w-full h-full rounded-sm border border-light-outline-variant/50 flex flex-col items-center justify-center gap-1 ${
                        isSage ? 'bg-light-secondary-container/70' : 'bg-light-surface-variant/80'
                      }`}
                    >
                      <MaterialIcon
                        name={isSage ? 'spa' : 'auto_awesome'}
                        className={`text-[18px] ${
                          isSage ? 'text-light-secondary' : 'text-light-primary'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setFanSeed((s) => s + 1)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[40px] rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60 font-label text-label-sm hover:bg-light-surface-container active:scale-95 transition-all duration-state-change"
            >
              <MaterialIcon name="shuffle" className="text-[16px]" />
              <span>重新洗牌展開</span>
            </button>
          </section>
        ) : (
          /* Revealed Tarot Card Result */
          <section aria-live="polite" className="flex flex-col gap-gutter-md">
            <article className="anim-tarot-reveal bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm whitespace-nowrap">
                  <MaterialIcon name="auto_awesome" className="text-[14px]" />
                  <span>{drawnCard.name}</span>
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  週三塔羅
                </span>
              </header>

              {/* Drawn Tarot Card Illustration */}
              <div className="flex justify-center py-gutter-xs">
                <div className="w-32 h-48 rounded-md bg-light-surface-container-low border border-light-outline-variant/60 shadow-sm p-gutter-sm flex flex-col items-center justify-between">
                  <span className="font-mono text-mono-sm text-light-primary">{drawnCard.roman}</span>
                  <div className="w-20 h-24 flex items-center justify-center">
                    <TarotArtwork roman={drawnCard.roman} />
                  </div>
                  <span className="font-headline text-label-sm text-light-on-surface">
                    {drawnCard.shortName}
                  </span>
                </div>
              </div>

              <h3 className="font-headline text-headline-md text-light-on-surface text-balance text-center">
                {drawnCard.headline}
              </h3>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {drawnCard.meaning}
              </p>

              <div className="rounded bg-light-surface-container-low border border-light-outline-variant/40 p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary">今日週三小練習</span>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {drawnCard.practice}
                </p>
              </div>
            </article>

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleSave}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-all duration-state-change"
              >
                <MaterialIcon name={saved ? 'check_circle' : 'bookmark_add'} className="text-[18px]" />
                <span>{saved ? '已收進信箱紀錄' : '收進信箱紀錄'}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-all duration-state-change"
              >
                <span>收好指引，再抽一張牌</span>
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
