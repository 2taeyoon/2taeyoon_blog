export interface MenuSectionWithButtons {
  id: string;
  title: string;
  count?: number;
  items: { label: string; href: string; count?: number }[];
  type: "withButtons";
}

export interface MenuSectionLinkOnly {
  id: string;
  title: string;
  count?: number;
  href: string;
  type: "linkOnly";
  exact?: boolean;
  /** 이 메뉴에 속한 글들의 날짜. New 뱃지 판단에 쓴다 */
  sortDates?: string[];
}

export type MenuSection = MenuSectionWithButtons | MenuSectionLinkOnly;
