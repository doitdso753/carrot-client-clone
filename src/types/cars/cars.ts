import type { ReactNode } from 'react';
import type { UserProfile } from '@/types/user-profile.ts';

import type {
  CAR_BRANDS,
  CAR_TYPES,
  CAR_FUEL_TYPES,
  CAR_TRANSMISSIONS,
} from './car-filter-constants.ts';

export type CarListItemStatus = 'reserved' | 'sold';

// 거래 유형별로 허용하는 판매 유형
type CarSaleTypeByTransaction = {
  sale: 'general';
  lease: 'lease' | 'rent';
};

export type CarTransactionType = keyof CarSaleTypeByTransaction;
export type CarSaleType = CarSaleTypeByTransaction[CarTransactionType];

type CarTransaction<T extends CarTransactionType> = {
  transactionType: T;
  saleType: CarSaleTypeByTransaction[T];
};

export type CarDetailInfoRow = {
  id?: string;
  label: ReactNode;
  value: ReactNode;
};

export type CarDetailOption = {
  code: 'singleOwner' | 'key';
  label: string;
};

export type CarLeaseInfo = {
  remainingMonths: number;
  totalMonthlyPayment: string;
  acquisitionPayment: string;
  maturityAmount: string;
  earlyTerminationAmount: string;
  totalAcquisitionCost: string;
};

export type CarSaleInfo = {
  registrationCost: number;
  directTradeSavings: number;
};

export type CarVehicleInfo = {
  brand: (typeof CAR_BRANDS)[number]['code'];
  carType: (typeof CAR_TYPES)[number]['code'];
  fuelCode: (typeof CAR_FUEL_TYPES)[number]['code'];
  transmissionCode: (typeof CAR_TRANSMISSIONS)[number]['code'];
  bodyType: string;
  registrationDate: string;
  displacement: string;
  fuel: string;
  transmission: string;
};

export type CarInsuranceInfo = {
  ownCarDamage: string;
  ownerChanges: string;
  usage: string;
  totalLossOrFlooding: string;
};

type CarListItemBase = {
  id: number;
  title: string;
  seller: UserProfile;
  status?: CarListItemStatus;
  // 판매가 또는 월 납입액을 원 단위로 저장
  price: number;
  modelYear: number;
  mileageKm: number;
  location: string;
  address: string;
  createdAt: string;
  commentCount: number;
  favoriteCount: number;
  viewCount: number;
  description: string;
  thumbnailImageUrl: string;
  imageUrls: [string, ...string[]];
  detailOptions: CarDetailOption[];
  vehicleInfo: CarVehicleInfo;
  insuranceInfo: CarInsuranceInfo;
};

type CarSaleListItem = CarListItemBase &
  CarTransaction<'sale'> & {
    saleInfo: CarSaleInfo;
    leaseInfo?: never;
  };

type CarLeaseListItem = CarListItemBase &
  CarTransaction<'lease'> & {
    saleInfo?: never;
    leaseInfo: CarLeaseInfo;
  };

export type CarList = CarSaleListItem | CarLeaseListItem;
export type CarListItem = CarList & {
  priceText: string;
  modelYearText: string;
  mileageText: string;
};
