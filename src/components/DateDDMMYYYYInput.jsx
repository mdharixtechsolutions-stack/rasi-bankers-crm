import React, { useEffect, useRef, useState } from 'react';
import { Calendar } from 'lucide-react';
import { formatDate, maskDDMMYYYY, parseDateToISO } from '../utils/formatUtils.js';

/**
 * Date input that displays and accepts DD/MM/YYYY while emitting canonical YYYY-MM-DD ISO dates.
 */
export default function DateDDMMYYYYInput({
  value = '',
  onChange,
  required = false,
  className = '',
  placeholder = 'DD/MM/YYYY',
  disabled = false,
  min = undefined,
  max = undefined
}) {
  const isoValue = parseDateToISO(value) || '';
  const [text, setText] = useState(() => (isoValue ? formatDate(isoValue) : ''));
  const [isInvalid, setIsInvalid] = useState(false);
  const pickerRef = useRef(null);

  useEffect(() => {
    const nextIso = parseDateToISO(value);
    if (nextIso) {
      setText(formatDate(nextIso));
      setIsInvalid(false);
    } else if (!value) {
      setText('');
      setIsInvalid(false);
    }
  }, [value]);

  const handleTextChange = (e) => {
    const masked = maskDDMMYYYY(e.target.value);
    setText(masked);
    if (masked.length === 0) {
      setIsInvalid(false);
      if (typeof onChange === 'function') onChange('');
      return;
    }
    if (masked.length === 10) {
      const parsed = parseDateToISO(masked);
      if (parsed) {
        setIsInvalid(false);
        if (typeof onChange === 'function') onChange(parsed);
      } else {
        setIsInvalid(true);
      }
    } else {
      setIsInvalid(false);
    }
  };

  const handleBlur = () => {
    if (!text) {
      setIsInvalid(false);
      return;
    }
    const parsed = parseDateToISO(text);
    if (parsed) {
      setText(formatDate(parsed));
      setIsInvalid(false);
      if (typeof onChange === 'function' && parsed !== isoValue) {
        onChange(parsed);
      }
    } else {
      // Revert to last valid ISO date if incomplete/invalid on blur
      if (isoValue) {
        setText(formatDate(isoValue));
        setIsInvalid(false);
      } else {
        setIsInvalid(true);
      }
    }
  };

  const handlePickerChange = (e) => {
    const pickedIso = parseDateToISO(e.target.value);
    if (pickedIso) {
      setText(formatDate(pickedIso));
      setIsInvalid(false);
      if (typeof onChange === 'function') onChange(pickedIso);
    }
  };

  return (
    <div className="relative flex items-center">
      <input
        type="text"
        inputMode="numeric"
        maxLength={10}
        value={text}
        onChange={handleTextChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        aria-invalid={isInvalid}
        className={`${className} pr-8 ${isInvalid ? 'border-red-500 focus:border-red-500' : ''}`}
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (pickerRef.current?.showPicker) {
            pickerRef.current.showPicker();
          } else {
            pickerRef.current?.click();
          }
        }}
        title="Pick date from calendar"
        className="absolute right-2 text-slate-400 hover:text-amber-600 cursor-pointer disabled:opacity-40"
        tabIndex={-1}
      >
        <Calendar className="w-3.5 h-3.5" />
      </button>
      <input
        ref={pickerRef}
        type="date"
        value={isoValue}
        min={min}
        max={max}
        onChange={handlePickerChange}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only pointer-events-none"
      />
    </div>
  );
}
