import type { ReactNode } from 'react';
import type { BuySellItem } from '@/types/buy-sell';
import BuySellRelatedSection from '@/components/buy-sell/buy-sell-related-section';
import { BUY_SELL_ITEMS } from '@/mocks/buy-sell';
import { BUY_SELL_ITEM_STATUS } from '@/types/buy-sell';

type BuySellDetailPopularSectionProps = {
  item: BuySellItem;
};

export default function BuySellDetailPopularSection({
  item,
}: BuySellDetailPopularSectionProps): ReactNode {
  // 같은 지역에서 거래가 완료되지 않은 다른 상품만 표시
  const nearbyItems = BUY_SELL_ITEMS.filter(
    (candidate) =>
      candidate.id !== item.id &&
      candidate.status !== BUY_SELL_ITEM_STATUS.SOLD &&
      candidate.seller.location === item.seller.location,
  ).sort(
    (first, second) =>
      (second.stats?.favoriteCount ?? 0) - (first.stats?.favoriteCount ?? 0),
  );
  return (
    <BuySellRelatedSection
      title={`${item.seller.location} 근처 인기 중고거래`}
      items={nearbyItems}
      hasStatusBadge
      moreHref={`/buy-sell?search=${encodeURIComponent(item.location)}`}
    />
  );
}
