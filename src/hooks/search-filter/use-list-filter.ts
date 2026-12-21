import { useSearchParams } from 'react-router';
import useRegion from '@/hooks/location/use-region.ts';
import { includesRegion, includesSearchKeyword } from '@/lib/search-utils.ts';

type FilterValue = string | undefined;

type UseListFilterOptions<Item> = {
  getRegionValues: (item: Item) => readonly FilterValue[];
  getSearchValues: (item: Item) => readonly FilterValue[];
  items: readonly Item[];
  matchesFilter?: (item: Item) => boolean;
};

type UseListFilterReturn<Item> = {
  filteredItems: Item[];
  region: string;
  searchKeyword: string;
};

// 지역, 검색어, 서비스별 상세 조건을 모두 만족하는 항목만 반환
export default function useListFilter<Item>({
  getRegionValues,
  getSearchValues,
  items,
  matchesFilter,
}: UseListFilterOptions<Item>): UseListFilterReturn<Item> {
  const { region } = useRegion();
  const [searchParams] = useSearchParams();
  const searchKeyword = searchParams.get('search')?.trim() ?? '';
  const filteredItems = items.filter(
    (item) =>
      includesRegion(region, getRegionValues(item)) &&
      includesSearchKeyword(searchKeyword, getSearchValues(item)) &&
      (!matchesFilter || matchesFilter(item)),
  );

  return { filteredItems, region, searchKeyword };
}
