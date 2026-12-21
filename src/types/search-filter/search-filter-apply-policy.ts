import type {
  SearchFilterSectionKey,
  SelectedFilterBySectionKey,
} from './search-filter-configs.ts';
import type {
  SearchFilterChangeHandlers,
  SearchFilterState,
} from './search-filter-state.ts';

// 두 적용 방식에서 공통으로 사용하는 바텀시트 상태와 동작
type BottomSheetFilter = {
  actions: SearchFilterChangeHandlers;
  filterState: SearchFilterState;
  selectedFilterBySectionKey: SelectedFilterBySectionKey;
  onSectionApply: (key: SearchFilterSectionKey) => void;
};

// 확인 후 적용할 때 표시하는 하단 버튼 영역
type FilterApplyFooter = {
  hasSelectedFilter: boolean;
  onApply: () => void;
  onReset: () => void;
};

// 선택 방식에 따른 필터 적용 규칙
export type SearchFilterApplyPolicy = {
  bottomSheet: BottomSheetFilter;
  footer: FilterApplyFooter | undefined;
  onOpenPopup: () => void;
  onSectionApply: (key: SearchFilterSectionKey) => void;
};

// 선택 즉시 적용하고 팝업을 닫는 데 필요한 값
export type CreateInstantApplyPolicyOptions = BottomSheetFilter & {
  onClosePopup: () => void;
};

// 임시 선택을 확인한 뒤 적용하는 데 필요한 값
export type CreateConfirmApplyPolicyOptions = BottomSheetFilter &
  FilterApplyFooter & {
    onOpenPopup: () => void;
    onAsideSectionApply: (key: SearchFilterSectionKey) => void;
  };
