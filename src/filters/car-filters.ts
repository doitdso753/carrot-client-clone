import type { CarList, CarVehicleInfo } from '@/types/cars';
import { CAR_RANGES, type SearchFilterState } from '@/types/search-filter';
import {
  matchesAvailability,
  matchesCode,
  matchesRange,
} from './common-filters.ts';

type CarFilters = SearchFilterState['selectedCodesByKey'];

// 차량 연료가 선택한 연료 유형에 해당하는지 확인
function matchesCarFuel(
  codes: CarFilters['fuel'],
  fuelCode: CarVehicleInfo['fuelCode'],
): boolean {
  // 일반 하이브리드 선택 시 가솔린 하이브리드도 포함
  if (fuelCode === 'gasolineHybrid' && codes?.includes('hybrid')) return true;

  return matchesCode(codes, fuelCode);
}

// 브랜드, 차종, 연료, 변속기, 판매 방식의 일치 여부 확인
function matchesCarOptions(item: CarList, filters: CarFilters): boolean {
  const { brand, carType, fuelCode, transmissionCode } = item.vehicleInfo;

  return (
    matchesCode(filters.brand, brand) &&
    matchesCode(filters.carType, carType) &&
    matchesCarFuel(filters.fuel, fuelCode) &&
    matchesCode(filters.transmission, transmissionCode) &&
    matchesCode(filters.saleType, item.saleType)
  );
}

// 차량 가격, 연식, 주행거리의 선택 범위 충족 여부 확인
function matchesCarRanges(item: CarList, filters: CarFilters): boolean {
  // 가격과 주행거리를 슬라이더의 만원, 만 km 단위로 변환
  const priceInTenThousandWon = item.price / 10000;
  const mileageInTenThousandKm = item.mileageKm / 10000;

  return (
    matchesRange(priceInTenThousandWon, filters.price, CAR_RANGES.price) &&
    matchesRange(item.modelYear, filters.year, CAR_RANGES.year) &&
    matchesRange(mileageInTenThousandKm, filters.mileage, CAR_RANGES.mileage)
  );
}

// 중고차 매물의 거래 상태와 상세 필터 조건 충족 여부 확인
export function matchesCar(item: CarList, state: SearchFilterState): boolean {
  const filters = state.selectedCodesByKey;

  return (
    matchesAvailability(state, item.status) &&
    matchesCarOptions(item, filters) &&
    matchesCarRanges(item, filters)
  );
}
