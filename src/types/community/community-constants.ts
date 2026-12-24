import { HotIcon } from '@/assets/icons';

export const COMMUNITY_CATEGORIES = [
  { code: 'popular', label: '인기글', icon: HotIcon },
  { code: 'all', label: '전체' },
  { code: 'restaurant', label: '맛집' },
  { code: 'event', label: '동네행사' },
  { code: 'pet', label: '반려동물' },
  { code: 'exercise', label: '운동' },
  { code: 'life', label: '생활/편의' },
  { code: 'lost', label: '분실/실종' },
  { code: 'hospital', label: '병원/약국' },
  { code: 'concern', label: '고민/사연' },
  { code: 'friend', label: '동네친구' },
  { code: 'moving', label: '이사/시공' },
  { code: 'realty', label: '주거/부동산' },
  { code: 'education', label: '교육' },
  { code: 'hobby', label: '취미' },
  { code: 'incident', label: '동네사건사고' },
  { code: 'scenery', label: '동네풍경' },
  { code: 'beauty', label: '미용' },
  { code: 'parenting', label: '임신/육아' },
  { code: 'general', label: '일반' },
] as const;
