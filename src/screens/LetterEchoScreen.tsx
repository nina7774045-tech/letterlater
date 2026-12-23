import { useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { ECHO_FEELINGS } from '../data/content';
import { DailyPrompt } from '../types';
import { formatTodayDotDate } from '../utils/storage';

interface LetterEchoScreenProps {
  prompt: DailyPrompt;
  onBack: () => void;
  onSaveEcho: (feeling?: string) => void;
  onGoHome: () => void;
}

export function LetterEchoScreen({
  prompt,
  onBack,
  onSaveEcho,
  onGoHome,
}: LetterEchoScreenProps) {
  const [replayCount, setReplayCount] = useState(0);
  const [selectedFeeling, setSelectedFeeling] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const todayDate = formatTodayDotDate();

  const handleToggleFeeling = (feeling: string) => {
    setSelectedFeeling((prev) => (prev === feeling ? null : feeling));
    setSaved(false);
  };

  const handleSave = () => {
    onSaveEcho(selectedFeeling ?? undefined);
    setSaved(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between pb-gutter-xl anim-page-in">
      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回問答卡片"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <MaterialIcon name="arrow_back" className="text-[20px]" />
        </button>

        <div className="flex flex-col items-center">
          <span className="font-label text-label-sm text-light-primary">今日信箋 · 2 / 2</span>
          <h1 className="font-headline text-title-md text-light-on-surface">收到回音信件</h1>
        </div>

        <button
          type="button"
          onClick={() => setReplayCount((c) => c + 1)}
          aria-label="重播收信動畫"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <MaterialIcon name="replay" className="text-[20px]" />
        </button>
      </header>

      {/* Main Content */}
      <main className="px-page-margin flex flex-col gap-gutter-lg flex-1">
        {/* 1. Letter Received Animation Stage */}
        <section aria-label="收到信件動畫" className="flex flex-col items-center gap-gutter-md pt-gutter-sm">
          <div className="relative w-full rounded-xl bg-light-surface-container-low border border-light-outline-variant/40 p-gutter-lg flex flex-col items-center justify-center gap-gutter-md overflow-hidden">
            <div
              key={replayCount}
              className="anim-glide relative w-64 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-sm p-gutter-md flex flex-col items-center gap-gutter-sm"
            >
              <div className="anim-slip w-full rounded-sm bg-light-secondary-container/50 px-gutter-md py-gutter-sm border border-light-outline-variant/40">
                <p className="font-label text-label-sm text-light-on-secondary-container text-center">
                  「有一封來自秋風的回信」
                </p>
              </div>

              <div className="flex items-center justify-center gap-gutter-sm py-gutter-xs">
                <div className="anim-wax w-10 h-10 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center shadow-sm shrink-0">
                  <MaterialIcon name="drafts" className="text-[20px]" filled />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-lg text-light-on-surface">
                    已收到回音信件
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {todayDate} · 來自：秋信
                  </span>
                </div>
              </div>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-center text-pretty">
              剛寄出的心事已經送達，信封裡為你折好了一段溫柔的回音。
            </p>
          </div>
        </section>

        {/* 2. Echo Reflection Card */}
        <section aria-labelledby="section-echo-title" className="anim-echo flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2
              id="section-echo-title"
              className="font-label text-label-sm text-light-on-surface-variant"
            >
              秋日回音 · 給此刻的你
            </h2>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
              <MaterialIcon name="spa" className="text-[14px]" />
              <span>{prompt.tag}</span>
            </span>
          </div>

          <article className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
            <header className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                {prompt.echoHeadline}
              </h3>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {prompt.echoBody}
            </p>

            {/* Gentle Feeling Check-in Chips */}
            <div className="pt-gutter-xs flex flex-col gap-gutter-sm border-t border-light-outline-variant/30">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                讀完這段回音，現在的感覺比較靠近？
              </span>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {ECHO_FEELINGS.map((feeling) => {
                  const pressed = selectedFeeling === feeling;
                  return (
                    <button
                      key={feeling}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => handleToggleFeeling(feeling)}
                      className={`inline-flex items-center px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                        pressed
                          ? 'bg-light-secondary-container text-light-on-secondary-container border border-transparent'
                          : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60 hover:bg-light-surface-container'
                      }`}
                    >
                      <span>{feeling}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </article>
        </section>

        {/* 3. Next Step Actions */}
        <section aria-label="後續行動" className="flex flex-col gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={handleSave}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container active:scale-95 transition-all duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <MaterialIcon name={saved ? 'check_circle' : 'bookmark_add'} className="text-[18px]" />
            <span>{saved ? '已收進信箱紀錄' : '收進信箱紀錄'}</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[48px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-all duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            <span>回到首頁，試試情境故事</span>
          </button>
        </section>
      </main>
    </div>
  );
}
