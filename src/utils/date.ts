const shanghaiDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Format a Date as YYYY-MM-DD in the site's Asia/Shanghai time zone. */
export function formatDate(date: unknown): string {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
  const parts = shanghaiDateFormatter.formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}
