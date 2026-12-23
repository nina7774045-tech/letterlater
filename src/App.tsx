import { useEffect, useMemo, useState } from 'react';
import { DAILY_PROMPTS } from './data/content';
import { HomeScreen } from './screens/HomeScreen';
import { LetterComposeScreen } from './screens/LetterComposeScreen';
import { LetterEchoScreen } from './screens/LetterEchoScreen';
import { MailboxScreen } from './screens/MailboxScreen';
import { StoriesScreen } from './screens/StoriesScreen';
import { TarotScreen } from './screens/TarotScreen';
import { AppScreen, MailboxEntry, StoryEnding, TarotCard } from './types';
import {
  countSentLetters,
  formatTodayDotDate,
  loadMailboxEntries,
  saveMailboxEntries,
} from './utils/storage';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [promptIndex, setPromptIndex] = useState(0);
  const [entries, setEntries] = useState<MailboxEntry[]>(() => loadMailboxEntries());
  const [storyScenarioIndex, setStoryScenarioIndex] = useState(0);
  const [lastLetterId, setLastLetterId] = useState<string | null>(null);
  const [currentDraftReply, setCurrentDraftReply] = useState<string>(DAILY_PROMPTS[0].defaultReply);

  const currentPrompt = DAILY_PROMPTS[promptIndex];
  const sentCount = useMemo(() => countSentLetters(entries), [entries]);
  const latestLetter = useMemo(
    () => entries.find((e) => e.category === 'letter') ?? entries[0],
    [entries],
  );

  useEffect(() => {
    saveMailboxEntries(entries);
  }, [entries]);

  const navigate = (nextScreen: AppScreen) => {
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleRefreshPrompt = () => {
    const nextIdx = (promptIndex + 1) % DAILY_PROMPTS.length;
    setPromptIndex(nextIdx);
    setCurrentDraftReply(DAILY_PROMPTS[nextIdx].defaultReply);
  };

  const handleWriteLetter = () => {
    setLastLetterId(null);
    setCurrentDraftReply(currentPrompt.defaultReply);
    navigate('letter-compose');
  };

  const handleOpenScenario = (index: number) => {
    setStoryScenarioIndex(index);
    navigate('stories');
  };

  const handleLetterSent = (replyText: string) => {
    setCurrentDraftReply(replyText);
    const id = lastLetterId ?? `letter-${Date.now()}`;
    const today = formatTodayDotDate();

    setEntries((prev) => {
      const exists = prev.some((item) => item.id === id);
      const updatedEntry: MailboxEntry = {
        id,
        category: 'letter',
        badgeLabel: '已收到回音',
        badgeIcon: 'mark_email_read',
        badgeTone: 'primary-soft',
        date: today,
        title: currentPrompt.question,
        content: `「${replyText}」`,
        echoLabel: '秋日回音',
        echoText: currentPrompt.echoHeadline,
      };
      if (exists) {
        return prev.map((item) => (item.id === id ? { ...updatedEntry, feeling: item.feeling } : item));
      }
      return [updatedEntry, ...prev];
    });
    setLastLetterId(id);
  };

  const handleViewEcho = (replyText: string) => {
    handleLetterSent(replyText);
    navigate('letter-echo');
  };

  const handleSaveEcho = (feeling?: string) => {
    const today = formatTodayDotDate();
    const id = lastLetterId ?? `letter-${Date.now()}`;
    setLastLetterId(id);

    setEntries((prev) => {
      const exists = prev.some((item) => item.id === id);
      if (exists) {
        return prev.map((item) =>
          item.id === id
            ? {
                ...item,
                feeling: feeling ?? item.feeling,
              }
            : item,
        );
      }
      const newEntry: MailboxEntry = {
        id,
        category: 'letter',
        badgeLabel: '已收到回音',
        badgeIcon: 'mark_email_read',
        badgeTone: 'primary-soft',
        date: today,
        title: currentPrompt.question,
        content: `「${currentDraftReply}」`,
        echoLabel: '秋日回音',
        echoText: currentPrompt.echoHeadline,
        feeling,
      };
      return [newEntry, ...prev];
    });
  };

  const handleSaveTarot = (card: TarotCard) => {
    const today = formatTodayDotDate();
    const id = `tarot-${today}-${card.roman}`;
    setEntries((prev) => {
      if (prev.some((item) => item.id === id)) return prev;
      const newEntry: MailboxEntry = {
        id,
        category: 'tarot',
        badgeLabel: '星期三塔羅',
        badgeIcon: 'auto_awesome',
        badgeTone: 'secondary-soft',
        date: today,
        title: card.name,
        content: `「${card.headline}」`,
      };
      return [newEntry, ...prev];
    });
  };

  const handleSaveEnding = (scenarioTitle: string, ending: StoryEnding) => {
    const today = formatTodayDotDate();
    const shortBadge = ending.badge.split('·')[0].trim();
    const id = `story-${scenarioTitle}-${shortBadge}`;
    const summaryText = ending.caution
      ? `「${ending.title}。${ending.caution}」`
      : `「${ending.title}。」`;

    setEntries((prev) => {
      if (prev.some((item) => item.id === id)) return prev;
      const newEntry: MailboxEntry = {
        id,
        category: 'story',
        badgeLabel: '情境結局',
        badgeIcon: ending.icon,
        badgeTone: ending.isMarriage ? 'primary-soft' : 'secondary-soft',
        date: today,
        title: `${scenarioTitle}· ${shortBadge}`,
        content: summaryText,
      };
      return [newEntry, ...prev];
    });
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-light-surface-container flex justify-center">
      <div className="w-full max-w-md min-h-screen bg-light-surface text-light-on-surface sm:border-x sm:border-light-outline-variant/35 sm:shadow-[0_0_40px_rgba(28,28,23,0.06)]">
        {screen === 'home' && (
          <HomeScreen
            prompt={currentPrompt}
            sentCount={sentCount}
            latestLetter={latestLetter}
            onRefreshPrompt={handleRefreshPrompt}
            onWriteLetter={handleWriteLetter}
            onOpenScenario={handleOpenScenario}
            onNavigate={navigate}
          />
        )}

        {screen === 'mailbox' && (
          <MailboxScreen
            entries={entries}
            sentCount={sentCount}
            onNavigate={navigate}
            onDeleteEntry={handleDeleteEntry}
          />
        )}

        {screen === 'letter-compose' && (
          <LetterComposeScreen
            prompt={currentPrompt}
            onBackHome={() => navigate('home')}
            onLetterSent={handleLetterSent}
            onViewEcho={handleViewEcho}
          />
        )}

        {screen === 'letter-echo' && (
          <LetterEchoScreen
            prompt={currentPrompt}
            onBack={() => navigate('letter-compose')}
            onSaveEcho={handleSaveEcho}
            onGoHome={() => navigate('home')}
          />
        )}

        {screen === 'tarot' && (
          <TarotScreen onBackHome={() => navigate('home')} onSaveTarot={handleSaveTarot} />
        )}

        {screen === 'stories' && (
          <StoriesScreen
            initialScenarioIndex={storyScenarioIndex}
            onBackHome={() => navigate('home')}
            onSaveEnding={handleSaveEnding}
          />
        )}
      </div>
    </div>
  );
}
