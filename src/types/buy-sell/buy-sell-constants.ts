export const BUY_SELL_ITEM_STATUS = {
  SELLING: 'selling',
  RESERVED: 'reserved',
  SOLD: 'sold',
} as const;

export const BUY_SELL_ITEM_STATUS_LABEL = {
  [BUY_SELL_ITEM_STATUS.SELLING]: '판매중',
  [BUY_SELL_ITEM_STATUS.RESERVED]: '예약중',
  [BUY_SELL_ITEM_STATUS.SOLD]: '거래완료',
} as const;

export const BUY_SELL_FILTER_CATEGORIES = [
  '디지털기기',
  '생활가전',
  '가구/인테리어',
  '생활/주방',
  '유아동',
  '유아도서',
  '여성의류',
  '여성잡화',
  '남성패션/잡화',
  '뷰티/미용',
  '스포츠/레저',
  '취미/게임/음반',
  '도서',
  '티켓/교환권',
  'e쿠폰',
  '가공식품',
  '건강기능식품',
  '반려동물용품',
  '식물',
  '기타 중고물품',
  '삽니다',
] as const;

export const BUY_SELL_PRICE_OPTIONS = [
  '5,000원 이하',
  '10,000원 이하',
  '20,000원 이하',
] as const;
