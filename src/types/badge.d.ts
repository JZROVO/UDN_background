// 徽章相關型別定義
export interface IBadge {
  name: string;
  category: string;
  condition: string;
  limited: string;
  endDate: string;
}
export interface IBadgeCategory {
  name: string;
  category: string;
  startTime: string;
  endTime: string;
}

export interface IApiBadgeDataList {
  label: string;
  values: string[];
}

export interface IApiBadgeRecord {
  vipId: string;
  badgeName: string;
  badgeProgress: number;
  badgeProgressTotal: number;
  badgeRecordCreatedDate: string;
  badgeRecordModifiedDate: string;
  badgeStatus: number;
  badgeAwardedDate: string;
}

export type BadgeOrCategory = IBadge | IBadgeCategory | null;
