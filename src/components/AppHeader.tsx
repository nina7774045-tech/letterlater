import { MaterialIcon } from './MaterialIcon';

interface AppHeaderProps {
  sentCount: number;
  onBrandClick: () => void;
  onSentBadgeClick: () => void;
}

export function AppHeader({ sentCount, onBrandClick, onSentBadgeClick }: AppHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-gutter-sm">
      <button
        type="button"
        onClick={onBrandClick}
        className="flex items-center gap-gutter-sm min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
      >
        <MaterialIcon name="local_post_office" className="text-light-primary text-[22px]" />
        <span className="font-headline text-title-md text-light-on-surface whitespace-nowrap">
          秋信
        </span>
      </button>

      <button
        type="button"
        onClick={onSentBadgeClick}
        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs min-h-[36px] rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm hover:opacity-90 active:scale-95 transition-all duration-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
      >
        <MaterialIcon name="mark_email_read" className="text-[16px]" />
        <span className="tabular-nums">已寄出 {sentCount} 封信</span>
      </button>
    </div>
  );
}
