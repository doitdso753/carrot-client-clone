import { useState, type ReactNode } from 'react';
import CarCardList from '@/components/ui/card-list/car-card-list.tsx';
import SearchFilter from '@/components/ui/search-filter/search-filter.tsx';
import ServiceListTitle from '@/components/ui/service-list-title.tsx';
import { matchesCar } from '@/filters';
import { INITIAL_SEARCH_FILTER_STATE } from '@/types/search-filter';
import useListFilter from '@/hooks/search-filter/use-list-filter.ts';
import { formatCarListItem } from '@/lib/car-formatter.ts';
import { CAR_ITEMS } from '@/mocks/cars';

export default function CarsContent(): ReactNode {
  const [filterState, handleFilterStateChange] = useState(
    INITIAL_SEARCH_FILTER_STATE,
  );
  const { filteredItems, region, searchKeyword } = useListFilter({
    getRegionValues: (item) => [item.location, item.address],
    getSearchValues: (item) => [
      item.title,
      item.description,
      item.location,
      item.address,
    ],
    matchesFilter: (item) => matchesCar(item, filterState),
    items: CAR_ITEMS,
  });

  return (
    <main className="service-list-page min-h-screen pb-20">
      <ServiceListTitle>
        {searchKeyword
          ? `${region} “${searchKeyword}” 검색 결과`
          : `${region} 중고차`}
      </ServiceListTitle>
      <div className="service-list-layout">
        <SearchFilter
          onFilterStateChange={handleFilterStateChange}
          region={region}
          variant="cars"
        />
        <CarCardList
          items={filteredItems.map(formatCarListItem)}
          region={region}
        />
      </div>
    </main>
  );
}
