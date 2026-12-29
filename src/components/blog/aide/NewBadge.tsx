"use client";

import { useNewPost } from "@/components/blog/aide/hooks/useNewPost";

export default function NewBadge({ sortDates }: { sortDates: string[] }) {
  const isNew = useNewPost(sortDates);
  return isNew ? <span className="menu_new">New</span> : null;
}
