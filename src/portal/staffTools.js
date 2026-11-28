import { useState } from 'react';

function readStoredView(key, fallback, allowedValues) {
  try {
    const stored = localStorage.getItem(key);
    return allowedValues.includes(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}

export function useStoredView(key, fallback, allowedValues) {
  const [value, setValue] = useState(() => readStoredView(key, fallback, allowedValues));

  function updateValue(nextValue) {
    if (!allowedValues.includes(nextValue)) return;
    setValue(nextValue);
    try {
      localStorage.setItem(key, nextValue);
    } catch {
      // The view still works for this session when browser storage is unavailable.
    }
  }

  return [value, updateValue];
}

function escapeCsvValue(value) {
  const text = String(value ?? '');
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function downloadCsv(filename, rows, columns) {
  const lines = [
    columns.map(({ label }) => escapeCsvValue(label)).join(','),
    ...rows.map(row => columns.map(({ key }) => escapeCsvValue(row[key])).join(',')),
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
