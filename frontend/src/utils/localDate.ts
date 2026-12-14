// A todo date is a local calendar day, not a timestamp.
export function toLocalDateKey(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function fromLocalDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addLocalDays(key: string, days: number): string {
  const date = fromLocalDateKey(key);
  date.setDate(date.getDate() + days);
  return toLocalDateKey(date);
}

export function getNextDays(baseDate: string, count = 7): { date: string; label: string }[] {
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  return Array.from({ length: count }, (_, index) => {
    const date = addLocalDays(baseDate, index + 1);
    const local = fromLocalDateKey(date);
    return { date, label: `${local.getMonth() + 1}/${local.getDate()} (${weekdays[local.getDay()]})` };
  });
}
