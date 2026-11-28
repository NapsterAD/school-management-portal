export const STORAGE_KEY = 'northstar-school-data';

const seed = {
  attendance: [
    { date: '2026-11-25', subject: 'Mathematics', status: 'Present' },
    { date: '2026-11-24', subject: 'Science', status: 'Present' },
    { date: '2026-11-23', subject: 'English', status: 'Absent' },
    { date: '2026-11-22', subject: 'History', status: 'Present' },
    { date: '2026-11-21', subject: 'Computer Science', status: 'Present' },
    { date: '2026-11-20', subject: 'Mathematics', status: 'Present' },
  ],
  attendanceRecords: {},
  homework: [
    { id: 1, subject: 'Mathematics', title: 'Quadratic equations – Exercise 5', due: '2026-11-28', status: 'Pending', teacher: 'Mr. Arjun Mehta' },
    { id: 2, subject: 'Science', title: 'Draw and label the human heart', due: '2026-11-29', status: 'Submitted', teacher: 'Ms. Priya Sharma' },
    { id: 3, subject: 'English', title: 'The Road Not Taken – poem analysis', due: '2026-11-30', status: 'Pending', teacher: 'Mrs. Neha Roy' },
    { id: 4, subject: 'History', title: 'The Industrial Revolution', due: '2026-11-21', status: 'Submitted', teacher: 'Mr. Kabir Das' },
  ],
  results: [
    { subject: 'Mathematics', score: 92, total: 100, grade: 'A+' },
    { subject: 'Science', score: 88, total: 100, grade: 'A' },
    { subject: 'English', score: 85, total: 100, grade: 'A+' },
    { subject: 'History', score: 90, total: 100, grade: 'A+' },
    { subject: 'Computer Science', score: 96, total: 100, grade: 'A+' },
  ],
  announcements: [
    { id: 1, title: 'Annual Sports Day', body: 'Annual Sports Day will be held on 5 December. Students should report by 8:00 AM.', date: '2026-11-25', by: 'Principal’s Office', tag: 'Event' },
    { id: 2, title: 'Winter timetable update', body: 'The revised winter timetable will come into effect from 1 December.', date: '2026-11-23', by: 'Academic Office', tag: 'Notice' },
    { id: 3, title: 'Parent-teacher meeting', body: 'Parents are invited for the PTM on Saturday, 28 November, from 10 AM to 1 PM.', date: '2026-11-20', by: 'School Administration', tag: 'Meeting' },
  ],
  students: [
    { id: 'NS-1042', name: 'Aarav Kumar', class: '8-A', roll: 12, attendance: '96%' },
    { id: 'NS-1043', name: 'Ananya Singh', class: '8-A', roll: 13, attendance: '98%' },
    { id: 'NS-1044', name: 'Vivaan Patel', class: '8-A', roll: 14, attendance: '91%' },
    { id: 'NS-1045', name: 'Diya Sharma', class: '8-A', roll: 15, attendance: '94%' },
    { id: 'NS-1046', name: 'Reyansh Gupta', class: '8-A', roll: 16, attendance: '89%' },
    { id: 'NS-1047', name: 'Myra Das', class: '8-A', roll: 17, attendance: '97%' },
  ],
  activity: [
    { id: 'activity-1', text: 'Attendance register reviewed for Class 8-A', date: '2026-11-28' },
    { id: 'activity-2', text: 'Homework due dates checked for the current week', date: '2026-11-28' },
  ],
  fees: {
    tuition: 18000,
    transport: 3500,
    paid: 18000,
    due: 3500,
    dueDate: '2026-11-30',
    tuitionPaidOn: '2026-10-10',
  },
};

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function readPortalData(storage) {
  try {
    const stored = JSON.parse((storage ?? localStorage).getItem(STORAGE_KEY));
    if (!isRecord(stored)) return seed;

    const data = { ...seed, ...stored, fees: { ...seed.fees, ...stored.fees } };
    for (const key of ['attendance', 'homework', 'results', 'announcements', 'students', 'activity']) {
      if (!Array.isArray(stored[key])) data[key] = seed[key];
    }
    if (!isRecord(stored.attendanceRecords)) data.attendanceRecords = seed.attendanceRecords;
    return data;
  } catch {
    return seed;
  }
}

export function writePortalData(key, value, storage) {
  try {
    const target = storage ?? localStorage;
    const current = readPortalData(target);
    const next = {
      ...current,
      [key]: typeof value === 'function' ? value(current[key]) : value,
    };
    target.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}

// Compatibility exports for the modular view modules retained from upstream.
export { seed };

export function initial() {
  return readPortalData();
}

export function money(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

export function dateLabel(date) {
  return new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
