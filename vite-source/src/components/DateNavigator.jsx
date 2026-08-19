'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import styles from './DateNavigator.module.css';

const dateRoutes = ['/usr/laporan-aktiviti', '/usr/penyakit-berjangkit', '/usr/kematian-harian', '/usr/bilik-isolasi', '/usr/cetak', '/usr/keselamatan'];

function formatDateMY(date) {
  const days = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
  const months = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];

  const d = new Date(date);
  const dayName = days[d.getDay()];
  const dayNum = d.getDate();
  const month = months[d.getMonth()];
  const year = d.getFullYear();

  return `${dayName}, ${dayNum} ${month} ${year}`;
}

function formatDateInput(date) {
  return date.toISOString().split('T')[0];
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export default function DateNavigator({ onDateChange, initialDate }) {
  const pathname = usePathname();

  const [selectedDate, setSelectedDate] = useState(initialDate ? new Date(initialDate) : new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Check visibility - must be after all useState hooks
  useEffect(() => {
    const visible = dateRoutes.some(route => pathname.startsWith(route));
    setIsVisible(visible);
  }, [pathname]);

  // Update date when initialDate changes
  useEffect(() => {
    if (initialDate) {
      setSelectedDate(new Date(initialDate));
    }
  }, [initialDate]);

  // Only show on date-based routes
  if (!isVisible) {
    return null;
  }

  const goToDate = (date) => {
    setSelectedDate(date);
    if (onDateChange) {
      onDateChange(formatDateInput(date));
    }
    setShowCalendar(false);
  };

  const goToPreviousDay = () => {
    goToDate(addDays(selectedDate, -1));
  };

  const goToNextDay = () => {
    goToDate(addDays(selectedDate, 1));
  };

  const goToToday = () => {
    goToDate(new Date());
  };

  const handleDateInputChange = (e) => {
    if (e.target.value) {
      goToDate(new Date(e.target.value));
    }
  };

  return (
    <div className={styles.dateNav}>
      <button 
        className={styles.navButton} 
        onClick={goToPreviousDay}
        aria-label="Previous day"
      >
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor"/>
        </svg>
      </button>

      <button 
        className={styles.todayButton}
        onClick={goToToday}
      >
        Today
      </button>

      <div className={styles.dateSelector}>
        <button 
          className={styles.dateButton}
          onClick={() => setShowCalendar(!showCalendar)}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" className={styles.calendarIcon}>
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z" fill="currentColor"/>
          </svg>
          <span className={styles.dateText}>{formatDateMY(selectedDate)}</span>
        </button>

        {showCalendar && (
          <div className={styles.calendarPopover}>
            <input
              type="date"
              className={styles.dateInput}
              value={formatDateInput(selectedDate)}
              onChange={handleDateInputChange}
              autoFocus
            />
          </div>
        )}
      </div>

      <button 
        className={styles.navButton} 
        onClick={goToNextDay}
        aria-label="Next day"
      >
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" fill="currentColor"/>
        </svg>
      </button>
    </div>
  );
}
