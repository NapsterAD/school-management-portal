import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEMO_CLASS_ID, DEMO_PARENT_STUDENT_ID, applyAttendanceChanges,
  getAttendanceSummary, getParentAttendance, getSchoolDate,
} from '../src/portal/attendance.js';
import { readPortalData, STORAGE_KEY, writePortalData } from '../src/portal/portalData.js';

const date = '2026-11-28';

function makeStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('saved attendance survives a fresh read and stays scoped to the school date', () => {
  const storage = makeStorage();
  const initialData = readPortalData(storage);
  assert.deepEqual(getAttendanceSummary(initialData, DEMO_CLASS_ID, date), {
    present: 0, absent: 0, unmarked: 6, total: 6,
  });

  const updated = writePortalData('attendanceRecords', (records) =>
    applyAttendanceChanges(records, DEMO_CLASS_ID, date, {
      [DEMO_PARENT_STUDENT_ID]: 'Absent',
      'NS-1043': 'Present',
    }), storage);
  assert.ok(updated);

  const reopened = readPortalData(storage);
  assert.deepEqual(getAttendanceSummary(reopened, DEMO_CLASS_ID, date), {
    present: 1, absent: 1, unmarked: 4, total: 6,
  });
  assert.equal(getAttendanceSummary(reopened, DEMO_CLASS_ID, '2026-11-27').absent, 0);
  assert.deepEqual(getParentAttendance(reopened).filter(row => row.date === date), [
    { date, subject: 'Class 8-A', status: 'Absent' },
  ]);
});

test('a failed write reports failure and leaves the previously stored marks intact', () => {
  const storage = makeStorage();
  writePortalData('attendanceRecords', {
    [DEMO_CLASS_ID]: { [date]: { [DEMO_PARENT_STUDENT_ID]: 'Present' } },
  }, storage);
  const lockedStorage = {
    getItem: storage.getItem,
    setItem() {
      throw new Error('Storage unavailable');
    },
  };

  const result = writePortalData('attendanceRecords', (records) =>
    applyAttendanceChanges(records, DEMO_CLASS_ID, date, { [DEMO_PARENT_STUDENT_ID]: 'Absent' }),
  lockedStorage);

  assert.equal(result, null);
  assert.equal(getParentAttendance(readPortalData(storage))[0].status, 'Present');
});

test('existing demo history loads and an explicit unmark supersedes the same date', () => {
  const storage = makeStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify({
    attendance: [{ date, subject: 'Mathematics', status: 'Present' }],
    fees: { due: 2000 },
  }));
  const legacy = readPortalData(storage);
  assert.equal(legacy.fees.due, 2000);
  assert.ok(legacy.fees.dueDate);
  assert.equal(getParentAttendance(legacy).length, 1);

  const current = writePortalData('attendanceRecords', (records) =>
    applyAttendanceChanges(records, DEMO_CLASS_ID, date, { [DEMO_PARENT_STUDENT_ID]: 'Unmarked' }),
  storage);
  assert.deepEqual(getParentAttendance(current), []);
});

test('staff activity initializes for older data and preserves the newest entries', () => {
  const storage = makeStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify({ homework: [] }));
  const legacy = readPortalData(storage);
  assert.ok(Array.isArray(legacy.activity));

  const updated = writePortalData('activity', items => [
    { id: 'new-activity', text: 'Saved attendance for Class 8-A', date },
    ...items,
  ], storage);

  assert.ok(updated);
  assert.equal(updated.activity[0].id, 'new-activity');
  assert.ok(updated.activity.length > 1);
});

test('the school day rolls over at midnight in Kolkata', () => {
  assert.equal(getSchoolDate(new Date('2026-11-27T18:29:59Z')), '2026-11-27');
  assert.equal(getSchoolDate(new Date('2026-11-27T18:30:00Z')), date);
});
