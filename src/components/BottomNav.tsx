import { AppScreen } from '../types';
import { MaterialIcon } from './MaterialIcon';

interface BottomNavProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

export function BottomNav({ activeScreen, onNavigate }: BottomNavProps) {
  const isHome = activeScreen === 'home';
  const isMailbox = activeScreen === 'mailbox';
  const isStories = activeScreen === 'stories';

  return (
    <nav
      aria-label="主要導覽"
      className="fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant/40"
    >
      <div className="max-w-md mx-auto grid grid-cols-3 h-16 items-center px-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-current={isHome ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-gutter-xs py-1 min-h-[44px] transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm ${
            isHome
              ? 'text-light-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <MaterialIcon name="home" className="text-[22px]" filled={isHome} />
          <span className="font-label text-label-sm whitespace-nowrap">首頁</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('mailbox')}
          aria-current={isMailbox ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-gutter-xs py-1 min-h-[44px] transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm ${
            isMailbox
              ? 'text-light-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <MaterialIcon name="mail" className="text-[22px]" filled={isMailbox} />
          <span className="font-label text-label-sm whitespace-nowrap">信箱紀錄</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('stories')}
          aria-current={isStories ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-gutter-xs py-1 min-h-[44px] transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm ${
            isStories
              ? 'text-light-primary'
              : 'text-light-on-surface-variant hover:text-light-on-surface'
          }`}
        >
          <MaterialIcon name="auto_stories" className="text-[22px]" filled={isStories} />
          <span className="font-label text-label-sm whitespace-nowrap">情境故事</span>
        </button>
      </div>
    </nav>
  );
}
