import type { ComponentType } from 'react';
import {
  CalendarFillIcon,
  HomeFillIcon,
  HotIcon,
  NoticeFillIcon,
} from '@/assets/icons';
import type { GroupScheduleStatus } from './group.ts';

type GroupCommonMenuCode = 'challenge' | 'home' | 'notice' | 'schedule';

export type GroupMenuItem = {
  code: GroupCommonMenuCode;
  icon: ComponentType;
  label: string;
};

export const GROUP_CATEGORIES = [
  { categoryCode: 'all', categoryText: '전체', id: 1 },
  { categoryCode: 'exercise', categoryText: '운동', id: 2 },
  { categoryCode: 'neighborhood-friend', categoryText: '동네친구', id: 3 },
  { categoryCode: 'outdoor-travel', categoryText: '아웃도어/여행', id: 4 },
  { categoryCode: 'self-development', categoryText: '자기계발', id: 5 },
  { categoryCode: 'family-parenting', categoryText: '가족/육아', id: 6 },
  { categoryCode: 'pet', categoryText: '반려동물', id: 7 },
  { categoryCode: 'food-drink', categoryText: '음식/음료', id: 8 },
  { categoryCode: 'hobby-entertainment', categoryText: '취미/오락', id: 9 },
  { categoryCode: 'reading-humanities', categoryText: '독서/인문학', id: 10 },
  { categoryCode: 'culture-art', categoryText: '문화/예술', id: 11 },
  { categoryCode: 'music-instrument', categoryText: '음악/악기', id: 12 },
  { categoryCode: 'etc', categoryText: '기타', id: 13 },
] as const;

export const GROUP_SEARCH_FILTER_CATEGORIES = GROUP_CATEGORIES.map(
  ({ categoryCode, categoryText }) => ({
    code: categoryCode,
    label: categoryText,
  }),
);

export const GROUP_BOARD_MENU_ITEMS = [
  { categoryCode: 'all', categoryText: '전체', id: 1 },
  { categoryCode: 'free', categoryText: '자유 게시판', id: 2 },
  { categoryCode: 'notice', categoryText: '공지사항', id: 3 },
  { categoryCode: 'schedule-review', categoryText: '일정후기', id: 4 },
  { categoryCode: 'greeting', categoryText: '가입인사', id: 5 },
] as const;

export const GROUP_COMMON_MENU_ITEMS: readonly GroupMenuItem[] = [
  { code: 'home', icon: HomeFillIcon, label: '홈' },
  { code: 'notice', icon: NoticeFillIcon, label: '공지사항' },
  { code: 'schedule', icon: CalendarFillIcon, label: '모임 일정' },
  { code: 'challenge', icon: HotIcon, label: '챌린지' },
];

export const GROUP_SCHEDULE_STATUS_LABELS: Record<GroupScheduleStatus, string> =
  {
    closed: '마감',
    ended: '종료',
    open: '모집중',
  };
