import type { ReactNode } from 'react';
import type { BuySellItem } from '@/types/buy-sell';
import DetailBreadcrumb from '@/components/ui/navigation/detail-breadcrumb.tsx';
import {
  BuySellDetailInfoSection,
  BuySellDetailMediaSection,
  BuySellDetailPopularSection,
  BuySellDetailSellerSection,
} from '@/components/buy-sell/sections';

type BuySellDetailProps = { item: BuySellItem };

export default function BuySellDetail({ item }: BuySellDetailProps): ReactNode {
  return (
    <main className="detail-page-wrapper">
      <DetailBreadcrumb
        items={[
          { label: '홈', to: '/' },
          {
            label: item.serviceCategoryText ?? '중고거래',
            to: '/buy-sell',
          },
          { label: item.title },
        ]}
      />

      <article className="detail-page-layout">
        <BuySellDetailMediaSection item={item} />
        <BuySellDetailInfoSection item={item} />
      </article>
      <div className="buy-sell-detail-related flex flex-col">
        <BuySellDetailSellerSection seller={item.seller} />
        <BuySellDetailPopularSection item={item} />
      </div>
    </main>
  );
}
