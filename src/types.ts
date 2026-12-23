export type AppScreen =
  | 'home'
  | 'mailbox'
  | 'letter-compose'
  | 'letter-echo'
  | 'tarot'
  | 'stories';

export type MailboxCategory = 'letter' | 'tarot' | 'story';

export interface DailyPrompt {
  id: string;
  tag: string;
  question: string;
  defaultReply: string;
  echoHeadline: string;
  echoBody: string;
}

export interface TarotCard {
  roman: string;
  shortName: string;
  name: string;
  headline: string;
  meaning: string;
  practice: string;
}

export interface StoryChoice {
  title: string;
  sub: string;
  score: number;
}

export interface StoryScene {
  time: string;
  location: string;
  desc: string;
  choices: StoryChoice[];
}

export interface StoryEnding {
  badge: string;
  icon: string;
  title: string;
  body: string;
  caution: string;
  isMarriage: boolean;
}

export interface StoryScenario {
  id: string;
  tabLabel: string;
  theme: string;
  title: string;
  hasMarriageEnding: boolean;
  scenes: StoryScene[];
  endings: {
    high: StoryEnding;
    mid: StoryEnding;
    low: StoryEnding;
  };
}

export interface MailboxEntry {
  id: string;
  category: MailboxCategory;
  badgeLabel: string;
  badgeIcon: string;
  badgeTone: 'primary-soft' | 'secondary-soft' | 'neutral';
  date: string;
  title: string;
  content: string;
  echoLabel?: string;
  echoText?: string;
  feeling?: string;
}
