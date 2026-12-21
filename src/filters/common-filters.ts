import {
  SEARCH_FILTER_AVAILABLE_ONLY_CODE,
  type SearchFilterRange,
  type SearchFilterState,
} from '@/types/search-filter';

// 같은 항목에서 선택한 값 중 하나 이상 일치하면 허용
export function matchesCode(
  codes: string[] | undefined,
  value?: string,
): boolean {
  return !codes?.length || (value !== undefined && codes.includes(value));
}

// 거래 가능한 매물만 보기 설정에 따른 판매 상태 확인
export function matchesAvailability(
  state: SearchFilterState,
  status?: string,
): boolean {
  const isAvailableOnly = state.selectedCodesByKey.availability?.includes(
    SEARCH_FILTER_AVAILABLE_ONLY_CODE,
  );

  // 필터를 선택하지 않았거나 거래 상태 정보가 없으면 허용
  if (!isAvailableOnly || !status) return true;

  return status === 'selling';
}

// 주어진 값이 선택한 최솟값과 최댓값을 포함한 범위에 속하는지 확인
export function matchesRange(
  value: number,
  codes: string[] | undefined,
  range: SearchFilterRange,
): boolean {
  if (codes?.length !== 2) return true;

  const [minimum, maximum] = codes.map(Number);
  // 슬라이더 왼쪽 끝은 하한 없음, 오른쪽 끝은 상한 없음으로 처리
  const hasNoLowerBound = minimum < range.minimum;
  const hasNoUpperBound = maximum > range.maximum;

  return (
    (hasNoLowerBound || value >= minimum) &&
    (hasNoUpperBound || value <= maximum)
  );
}
