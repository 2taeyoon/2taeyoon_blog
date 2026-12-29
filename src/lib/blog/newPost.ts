const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * 올린 지 24시간이 안 된 글이 있는지 확인한다.
 * sortDate에는 시각이 없어 그날 늦게 올린 글까지 24시간을 채우도록, 한국 시간으로 올린 다음 날까지 새 글로 본다.
 */
export function hasNewPost(sortDates: string[], now: number): boolean {
  return sortDates.some((sortDate) => {
    const publishedDay = new Date(`${sortDate}T00:00:00+09:00`).getTime();
    return now >= publishedDay && now < publishedDay + DAY_MS * 2;
  });
}
