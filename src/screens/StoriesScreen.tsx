import { useCallback, useEffect, useState } from 'react';
import { MaterialIcon } from '../components/MaterialIcon';
import { PinkPetalsOverlay } from '../components/PinkPetalsOverlay';
import { STORY_SCENARIOS } from '../data/content';
import { StoryChoice, StoryEnding } from '../types';
import {
  playWeddingMarch,
  stopWeddingMarch,
  unlockWeddingMarchAudio,
} from '../utils/pianoAudio';

interface StoriesScreenProps {
  initialScenarioIndex: number;
  onBackHome: () => void;
  onSaveEnding: (scenarioTitle: string, ending: StoryEnding) => void;
}

function shuffleChoices(choices: StoryChoice[]): StoryChoice[] {
  const copy = choices.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function StoriesScreen({
  initialScenarioIndex,
  onBackHome,
  onSaveEnding,
}: StoriesScreenProps) {
  const [scenarioIndex, setScenarioIndex] = useState(initialScenarioIndex);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [scoreHistory, setScoreHistory] = useState<number[]>([]);
  const [ending, setEnding] = useState<StoryEnding | null>(null);
  const [displayedChoices, setDisplayedChoices] = useState<StoryChoice[]>(() =>
    shuffleChoices(STORY_SCENARIOS[initialScenarioIndex].scenes[0].choices),
  );
  const [petalKey, setPetalKey] = useState(0);
  const [showPetals, setShowPetals] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const scenario = STORY_SCENARIOS[scenarioIndex];
  const scene = scenario.scenes[sceneIndex];

  useEffect(() => {
    return () => {
      stopWeddingMarch();
    };
  }, []);

  const clearCelebration = useCallback(() => {
    stopWeddingMarch();
    setIsMusicPlaying(false);
    setShowPetals(false);
  }, []);

  const triggerMarriageCelebration = useCallback(() => {
    setPetalKey((k) => k + 1);
    setShowPetals(true);
    setIsMusicPlaying(true);
    playWeddingMarch(() => setIsMusicPlaying(false));
  }, []);

  const handleSelectScenario = (index: number) => {
    clearCelebration();
    setScenarioIndex(index);
    setSceneIndex(0);
    setTotalScore(0);
    setScoreHistory([]);
    setEnding(null);
    setDisplayedChoices(shuffleChoices(STORY_SCENARIOS[index].scenes[0].choices));
  };

  const handleRandomScenario = () => {
    const next = (scenarioIndex + 1) % STORY_SCENARIOS.length;
    handleSelectScenario(next);
  };

  const handleBack = () => {
    if (ending) {
      clearCelebration();
      const lastSceneIdx = scenario.scenes.length - 1;
      const previousScore =
        scoreHistory.length > 0
          ? scoreHistory.slice(0, -1).reduce((sum, v) => sum + v, 0)
          : 0;
      setEnding(null);
      setSceneIndex(lastSceneIdx);
      setScoreHistory((h) => h.slice(0, -1));
      setTotalScore(previousScore);
      setDisplayedChoices(shuffleChoices(scenario.scenes[lastSceneIdx].choices));
      return;
    }

    if (sceneIndex > 0) {
      const prevIdx = sceneIndex - 1;
      const previousScore =
        scoreHistory.length > 0
          ? scoreHistory.slice(0, -1).reduce((sum, v) => sum + v, 0)
          : 0;
      setSceneIndex(prevIdx);
      setScoreHistory((h) => h.slice(0, -1));
      setTotalScore(previousScore);
      setDisplayedChoices(shuffleChoices(scenario.scenes[prevIdx].choices));
      return;
    }

    clearCelebration();
    onBackHome();
  };

  const handleChoose = (choice: StoryChoice) => {
    unlockWeddingMarchAudio();
    const nextScore = totalScore + choice.score;
    setTotalScore(nextScore);
    setScoreHistory((h) => [...h, choice.score]);

    if (sceneIndex < scenario.scenes.length - 1) {
      const nextSceneIdx = sceneIndex + 1;
      setSceneIndex(nextSceneIdx);
      setDisplayedChoices(shuffleChoices(scenario.scenes[nextSceneIdx].choices));
    } else {
      const resolvedEnding: StoryEnding =
        nextScore >= 8
          ? scenario.endings.high
          : nextScore >= 4
            ? scenario.endings.mid
            : scenario.endings.low;

      setEnding(resolvedEnding);
      onSaveEnding(scenario.title, resolvedEnding);

      if (resolvedEnding.isMarriage) {
        triggerMarriageCelebration();
      }
    }
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      stopWeddingMarch();
      setIsMusicPlaying(false);
    } else {
      triggerMarriageCelebration();
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between pb-gutter-xl relative anim-page-in">
      {showPetals && <PinkPetalsOverlay activeKey={petalKey} />}

      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={handleBack}
          aria-label={ending || sceneIndex > 0 ? '回到上一幕' : '返回首頁'}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <MaterialIcon name="arrow_back" className="text-[20px]" />
        </button>

        <div className="flex flex-col items-center">
          <span
            className={`font-label text-label-sm ${
              ending ? 'text-light-secondary' : 'text-light-primary'
            }`}
          >
            {ending ? '故事結局' : `第 ${sceneIndex + 1} 幕 · 共 ${scenario.scenes.length} 幕`}
          </span>
          <h1 className="font-headline text-title-md text-light-on-surface">沉浸情境故事</h1>
        </div>

        <button
          type="button"
          onClick={handleRandomScenario}
          aria-label="隨機切換主題情境"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/50 hover:bg-light-surface-container active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <MaterialIcon name="shuffle" className="text-[20px]" />
        </button>
      </header>

      {/* Main Content */}
      <main className="px-page-margin flex flex-col gap-gutter-md flex-1">
        {/* Theme Selector Chips */}
        <section aria-label="主題情境切換" className="flex flex-wrap items-center gap-gutter-sm">
          {STORY_SCENARIOS.map((item, idx) => {
            const active = idx === scenarioIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectScenario(idx)}
                className={`inline-flex items-center px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm transition-colors duration-state-change whitespace-nowrap ${
                  active
                    ? 'bg-light-secondary-container text-light-on-secondary-container border border-transparent'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant/60 hover:bg-light-surface-container'
                }`}
              >
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </section>

        {!ending ? (
          <>
            {/* 5-Step Progress Bars */}
            <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
              <div className="flex items-center gap-gutter-xs flex-1" aria-hidden="true">
                {scenario.scenes.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-state-change ${
                      idx <= sceneIndex
                        ? 'bg-light-primary'
                        : 'bg-light-surface-container-highest'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                {scene.time}
              </span>
            </div>

            {/* Story Prompt Stage */}
            <section
              key={`${scenario.id}-${sceneIndex}`}
              aria-labelledby="scenario-title"
              className="flex flex-col gap-gutter-md anim-page-in"
            >
              <article className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/50 shadow-sm flex flex-col gap-gutter-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-sm text-light-primary">
                    {scenario.theme}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                    {scene.location}
                  </span>
                </header>

                <h2
                  id="scenario-title"
                  className="font-headline text-headline-md text-light-on-surface text-balance"
                >
                  {scenario.title}
                </h2>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {scene.desc}
                </p>
              </article>

              {/* Choices */}
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  你的回應會影響接下來的對話走向
                </span>

                {displayedChoices.map((choice, i) => (
                  <button
                    key={`${choice.title}-${i}`}
                    type="button"
                    onClick={() => handleChoose(choice)}
                    className="w-full text-left bg-light-surface-container-lowest text-light-on-surface rounded-md p-gutter-md border border-light-outline-variant/50 hover:border-light-primary active:scale-[0.99] transition-all duration-state-change flex items-center justify-between gap-gutter-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-md text-light-on-surface">
                        {choice.title}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {choice.sub}
                      </span>
                    </div>
                    <MaterialIcon
                      name="chevron_right"
                      className={`text-[20px] shrink-0 ${
                        i === 0 ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* Ending Stage */
          <section aria-live="polite" className="flex flex-col gap-gutter-md anim-page-in">
            <article className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-gutter-lg border border-light-outline-variant/50 shadow-sm flex flex-col gap-gutter-md">
              <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm whitespace-nowrap">
                  <MaterialIcon name={ending.icon} className="text-[14px]" />
                  <span>{ending.badge}</span>
                </span>

                {ending.isMarriage && (
                  <button
                    type="button"
                    onClick={handleToggleMusic}
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-90 active:scale-95 transition-all duration-state-change whitespace-nowrap"
                  >
                    <MaterialIcon name="music_note" className="text-[14px]" />
                    <span>{isMusicPlaying ? '停止鋼琴演奏' : '重播鋼琴進行曲'}</span>
                  </button>
                )}
              </header>

              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                  {ending.title}
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {ending.body}
                </p>
                {ending.caution && (
                  <p className="font-label text-label-sm text-light-primary pt-gutter-xs">
                    {ending.caution}
                  </p>
                )}
              </div>

              <footer className="pt-gutter-sm border-t border-light-outline-variant/30 flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => handleSelectScenario(scenarioIndex)}
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-container-high active:scale-95 transition-all duration-state-change"
                >
                  <span>重新體驗這個情境</span>
                </button>
              </footer>
            </article>
          </section>
        )}
      </main>
    </div>
  );
}
