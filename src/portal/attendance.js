export const DEMO_CLASS_ID = '8-A';
export const DEMO_PARENT_STUDENT_ID = 'NS-1042';
export const ATTENDANCE_STATES = ['Unmarked', 'Present', 'Absent'];

const SCHOOL_TIME_ZONE = 'Asia/Kolkata';

const schoolDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: SCHOOL_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function getSchoolDate(date = new Date()) {
  const parts = Object.fromEntries(schoolDateFormatter.formatToParts(date).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function formatAttendanceDate(date, dateStyle = 'medium') {
  return new Intl.DateTimeFormat('en-IN', { timeZone: SCHOOL_TIME_ZONE, dateStyle })
    .format(new Date(`${date}T00:00:00+05:30`));
}

function asRecord(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

export function getClassStudents(data, classId = DEMO_CLASS_ID) {
  return data.students.filter(student => student.class === classId);
}

export function getSavedMarks(data, classId, date) {
  const classes = asRecord(data.attendanceRecords);
  return asRecord(asRecord(classes[classId])[date]);
}

export function getStudentMark(marks, studentId) {
  return ATTENDANCE_STATES.includes(marks[studentId]) ? marks[studentId] : 'Unmarked';
}

export function summarizeMarks(students, marks) {
  const counts = { Present: 0, Absent: 0, Unmarked: 0 };
  for (const student of students) counts[getStudentMark(marks, student.id)] += 1;
  return { present: counts.Present, absent: counts.Absent, unmarked: counts.Unmarked, total: students.length };
}

export function getAttendanceSummary(data, classId, date) {
  return summarizeMarks(getClassStudents(data, classId), getSavedMarks(data, classId, date));
}

export function applyAttendanceChanges(attendanceRecords, classId, date, changes) {
  const classes = asRecord(attendanceRecords);
  const dates = asRecord(classes[classId]);
  return {
    ...classes,
    [classId]: { ...dates, [date]: { ...asRecord(dates[date]), ...changes } },
  };
}

export function getParentAttendance(data) {
  const student = data.students.find(({ id }) => id === DEMO_PARENT_STUDENT_ID);
  const dates = student ? asRecord(asRecord(data.attendanceRecords)[student.class]) : {};
  const savedRows = [];
  const updatedDates = new Set();

  for (const [date, entry] of Object.entries(dates)) {
    const status = asRecord(entry)[DEMO_PARENT_STUDENT_ID];
    if (!ATTENDANCE_STATES.includes(status)) continue;

    // An explicit reset takes precedence over sample history for the same date.
    updatedDates.add(date);
    if (status !== 'Unmarked') savedRows.push({ date, subject: `Class ${student.class}`, status });
  }

  // Unkeyed rows in the original demo are historical records for this child.
  const history = data.attendance.filter(record =>
    (!record.studentId || record.studentId === DEMO_PARENT_STUDENT_ID) && !updatedDates.has(record.date),
  );

  return [...savedRows, ...history].sort((a, b) => b.date.localeCompare(a.date));
}
