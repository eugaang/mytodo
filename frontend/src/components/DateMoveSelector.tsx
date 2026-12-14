import { BottomSheet } from './BottomSheet';
import { getNextDays } from '../utils/localDate';

interface DateMoveSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDate: (date: string) => void;
  currentDate: string;
  isMobile: boolean;
}

export function DateMoveSelector({
  isOpen,
  onClose,
  onSelectDate,
  currentDate,
  isMobile,
}: DateMoveSelectorProps) {
  const dateOptions = getNextDays(currentDate, 7);

  const content = (
    <div className="date-move-options">
      {dateOptions.map(({ date, label }) => (
        <button
          key={date}
          className="date-move-option"
          onClick={() => {
            onSelectDate(date);
            onClose();
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );

  if (isMobile) {
    return (
      <BottomSheet isOpen={isOpen} onClose={onClose} title="날짜 이동">
        {content}
      </BottomSheet>
    );
  }

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-small" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>날짜 이동</h3>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>
        {content}
      </div>
    </div>
  );
}
