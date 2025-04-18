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

export interface IBadgeDataList {
  label: string;
  values: string[];
}

export type BadgeOrCategory = IBadge | IBadgeCategory | null;
