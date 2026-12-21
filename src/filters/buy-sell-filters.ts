import type { BuySellItem } from '@/types/buy-sell';
import type { SearchFilterState } from '@/types/search-filter';
import { matchesAvailability, matchesCode } from './common-filters.ts';

// 중고거래 상품의 거래 상태, 카테고리, 가격 범위 조건 충족 여부 확인
export function matchesBuySell(
  item: BuySellItem,
  state: SearchFilterState,
): boolean {
  const range = state.appliedPriceRange;
  return (
    matchesAvailability(state, item.status) &&
    matchesCode(state.selectedCodesByKey.category, item.categoryText) &&
    (!range?.minimumPrice || item.price >= Number(range.minimumPrice)) &&
    (!range?.maximumPrice || item.price <= Number(range.maximumPrice))
  );
}
