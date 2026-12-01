import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyOperationsChange, initialOperationsState, OPERATIONS_STORAGE_KEY, readOperationsState,
  writeOperationsChange,
} from '../src/suite/operationsState.js';

function makeStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

test('operation changes update the entity and prepend an immutable audit entry', () => {
  const next = applyOperationsChange(initialOperationsState, {
    kind: 'application-stage',
    entityId: 'ADM-2701',
    payload: { stage: 'Interview', note: 'Documents verified' },
    audit: { id: 'audit-1', summary: 'Moved application to interview' },
  });
  assert.equal(next.applicationStages['ADM-2701'].stage, 'Interview');
  assert.equal(next.audit[0].id, 'audit-1');
  assert.deepEqual(initialOperationsState.applicationStages, {});
});

test('saved operation state survives a fresh read', () => {
  const storage = makeStorage();
  const actor = { name: 'Rohan Nair', roleLabel: 'Admissions' };
  const saved = writeOperationsChange({
    kind: 'application-stage',
    module: 'admissions',
    entityId: 'ADM-2702',
    payload: { stage: 'Decision', note: '' },
    summary: 'Moved Kabir Joshi to decision',
    auditId: 'audit-2',
    at: '2026-11-30T09:00:00.000Z',
  }, actor, storage);
  assert.ok(saved);
  assert.equal(readOperationsState(storage).applicationStages['ADM-2702'].stage, 'Decision');
  assert.ok(storage.getItem(OPERATIONS_STORAGE_KEY));
});

test('a failed operation write returns null and preserves the prior state', () => {
  const storage = makeStorage();
  storage.setItem(OPERATIONS_STORAGE_KEY, JSON.stringify(initialOperationsState));
  const locked = { getItem: storage.getItem, setItem() { throw new Error('locked'); } };
  const saved = writeOperationsChange({
    kind: 'route-note', module: 'transport', entityId: 'Route 14', payload: { note: 'Checked' }, summary: 'Added route note',
  }, { name: 'Imran Khan', roleLabel: 'Transport' }, locked);
  assert.equal(saved, null);
  assert.deepEqual(readOperationsState(storage).routeNotes, {});
});
