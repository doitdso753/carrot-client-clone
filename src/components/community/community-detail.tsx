import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import {
  CommunityCommentSection,
  CommunityPopularSection,
  CommunityPostSection,
} from '@/components/community/sections';
import DetailBreadcrumb from '@/components/ui/navigation/detail-breadcrumb.tsx';
import SearchFilterSidebar from '@/components/ui/search-filter/search-filter-sidebar.tsx';
import type { CommunityDetailData } from '@/types/community';
import type { SearchFilterSectionKey } from '@/types/search-filter';

type CommunityDetailProps = {
  item: CommunityDetailData;
};

export default function CommunityDetail({
  item,
}: CommunityDetailProps): ReactNode {
  const navigate = useNavigate();

  const handleFilterSelect = (
    key: SearchFilterSectionKey,
    code: string,
  ): void => {
    if (key === 'category') {
      navigate(`/community?category=${code}`);
    }
  };

  return (
    <main className="detail-page-wrapper">
      <DetailBreadcrumb
        items={[
          { label: '홈', to: '/' },
          { label: '동네생활', to: '/community' },
          { label: item.categoryText },
        ]}
      />

      <div className="community-detail-layout">
        <SearchFilterSidebar
          region={item.location}
          sectionKeys={['category']}
          initialFilterCodes={{ category: item.categoryCode }}
          variant="community"
          onSectionOptionSelect={handleFilterSelect}
        />

        <div className="community-detail-main">
          <CommunityPostSection item={item} />

          <CommunityCommentSection comments={item.comments} />

          <CommunityPopularSection
            currentItemId={item.id}
            location={item.location}
          />
        </div>
      </div>
    </main>
  );
}
