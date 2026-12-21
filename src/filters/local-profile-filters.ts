import type { LocalProfileItem } from '@/types/local-profile';
import type { SearchFilterState } from '@/types/search-filter';
import { matchesCode } from './common-filters.ts';

// 동네업체의 카테고리와 편의 옵션 조건 충족 여부 확인
export function matchesLocalProfile(
  item: LocalProfileItem,
  state: SearchFilterState,
): boolean {
  const { category, options } = state.selectedCodesByKey;
  if (!matchesCode(category, item.categoryCode)) return false;

  // 선택한 편의 옵션을 모두 제공하는 업체만 허용
  const isCouponMatched = !options?.includes('coupon') || item.coupon;
  const isInstantBookingMatched =
    !options?.includes('instantBooking') || !!item.hasInstantBooking;
  const isInstantPaymentMatched =
    !options?.includes('instantPayment') || !!item.hasInstantPayment;

  return isCouponMatched && isInstantBookingMatched && isInstantPaymentMatched;
}
