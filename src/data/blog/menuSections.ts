import { CardProps } from "@/types/blog/card.types";
import { MenuSection } from "@/types/blog/menu.types";
import { allBlogCards, BLOG_CATEGORIES } from "./cards";

function getSortDates(cards: CardProps[]) {
  return cards.flatMap((card) => card.sortDate ?? []);
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: "home",
    title: "Home",
    href: "/blog",
    count: allBlogCards.length,
    type: "linkOnly",
    exact: true,
    sortDates: getSortDates(allBlogCards),
  },
  ...BLOG_CATEGORIES.map(({ id, label, href, data }) => ({
    id,
    title: label,
    href,
    count: data.cards.length,
    type: "linkOnly" as const,
    sortDates: getSortDates(data.cards),
  })),
];
