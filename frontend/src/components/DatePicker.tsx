// T07: DatePicker 컴포넌트 (달력 팝업 연동)
import { useState } from 'react';
import { CalendarPopup } from './CalendarPopup';
import { addLocalDays, fromLocalDateKey, toLocalDateKey } from '../utils/localDate';

interface DatePickerProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

function formatDisplayDate(dateStr: string): string {
  const date = fromLocalDateKey(dateStr);
  const today = toLocalDateKey(new Date());

  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
  const weekday = weekdays[date.getDay()];

  if (dateStr === today) return `오늘 (${weekday})`;
  if (dateStr === addLocalDays(today, 1)) return `내일 (${weekday})`;
  if (dateStr === addLocalDays(today, -1)) return `어제 (${weekday})`;

  return `${date.getMonth() + 1}/${date.getDate()} (${weekday})`;
}

export function DatePicker({ selectedDate, onDateChange }: DatePickerProps) {
  const [showCalendar, setShowCalendar] = useState(false);

  const handlePrev = () => onDateChange(addLocalDays(selectedDate, -1));
  const handleNext = () => onDateChange(addLocalDays(selectedDate, 1));

  const handleDateSelect = (date: string) => {
    onDateChange(date);
    setShowCalendar(false);
  };

  return (
    <div className="date-picker">
      <button onClick={handlePrev} className="date-nav-btn">
        &lt;
      </button>
      <span
        className="date-display clickable"
        onClick={() => setShowCalendar(true)}
      >
        {formatDisplayDate(selectedDate)}
      </span>
      <button onClick={handleNext} className="date-nav-btn">
        &gt;
      </button>

      {showCalendar && (
        <CalendarPopup
          selectedDate={selectedDate}
          onSelect={handleDateSelect}
          onClose={() => setShowCalendar(false)}
        />
      )}
    </div>
  );
}
