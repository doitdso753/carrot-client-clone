import type {
  LocalProfileCategoryItem,
  LocalProfileOptionItem,
} from './local-profile.ts';

export const LOCAL_PROFILE_CATEGORIES: LocalProfileCategoryItem[] = [
  { code: 'food', label: '음식' },
  { code: 'cafeDessert', label: '카페·디저트' },
  { code: 'beauty', label: '뷰티' },
  { code: 'hobby', label: '취미' },
  { code: 'hospitalPharmacy', label: '병원·약국' },
  { code: 'movingDelivery', label: '이사·용달' },
  { code: 'life', label: '생활' },
  { code: 'education', label: '교육' },
  { code: 'repair', label: '수리' },
  { code: 'exercise', label: '운동' },
  { code: 'childcare', label: '육아' },
  { code: 'pet', label: '반려동물' },
  { code: 'hairSalon', label: '미용실' },
  { code: 'cleaning', label: '청소' },
  { code: 'laundry', label: '세탁소' },
  { code: 'interiorConstruction', label: '인테리어시공' },
  { code: 'bungeoppang', label: '붕어빵' },
  { code: 'pollingPlace', label: '투표소' },
];

export const LOCAL_PROFILE_OPTIONS: LocalProfileOptionItem[] = [
  { code: 'coupon', label: '쿠폰' },
  { code: 'instantBooking', label: '바로예약' },
  { code: 'instantPayment', label: '바로결제' },
];
