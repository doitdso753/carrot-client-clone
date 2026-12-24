import type { CarList, CarListItem, CarSaleType } from '@/types/cars';

// 원 단위 금액을 만원 단위로 표시
export function formatCarAmount(amount: number): string {
  return `${(amount / 10000).toLocaleString('ko-KR')}만원`;
}

// 일반 매물은 판매가, 렌트와 리스는 월 납입액으로 표시
export function formatCarPrice(price: number, saleType: CarSaleType): string {
  const formattedPrice = formatCarAmount(price);

  switch (saleType) {
    case 'general':
      return formattedPrice;
    case 'rent':
      return `렌트 ${formattedPrice}/월`;
    case 'lease':
      return `리스 ${formattedPrice}/월`;
  }
}

// 차량 연식을 연도 끝 두 자리로 표시
export function formatCarModelYear(modelYear: number): string {
  return `${String(modelYear).slice(-2)}년식`;
}

// 주행거리 1만 km 미만은 km 단위로, 1만 km 이상은 만 km 단위로 표시
export function formatCarMileage(mileageKm: number): string {
  if (mileageKm < 10000) {
    return `${mileageKm.toLocaleString('ko-KR')}km`;
  }

  return `${mileageKm / 10000}만km`;
}

// 차량 원본 데이터에 가격, 연식, 주행거리 표시 문구 추가
export function formatCarListItem(item: CarList): CarListItem {
  return {
    ...item,
    priceText: formatCarPrice(item.price, item.saleType),
    modelYearText: formatCarModelYear(item.modelYear),
    mileageText: formatCarMileage(item.mileageKm),
  };
}
