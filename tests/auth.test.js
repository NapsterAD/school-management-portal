import assert from 'node:assert/strict';
import test from 'node:test';
import {
  accessRoleForSession, canAccessDocument, canAccessModule, clearDemoSession, credentialsMatch,
  getDemoAccount, modulesForRole, readDemoSession, saveDemoSession,
} from '../src/auth/demoAuth.js';

function makeStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
}

test('demo credentials resolve each role without exposing a password in the saved session', () => {
  const storage = makeStorage();
  const account = getDemoAccount('staff', 'accounts');
  assert.equal(credentialsMatch('staff', 'accounts', account.email, account.password), true);
  const saved = saveDemoSession(account, storage);
  assert.equal(saved.staffRole, 'accounts');
  assert.equal('password' in saved, false);
  assert.deepEqual(readDemoSession(storage), saved);
  clearDemoSession(storage);
  assert.equal(readDemoSession(storage), null);
});

test('role permissions keep staff workspaces least-privilege', () => {
  assert.equal(canAccessModule('teacher', 'learning'), true);
  assert.equal(canAccessModule('teacher', 'hr'), false);
  assert.deepEqual(modulesForRole('analyst'), ['analytics']);
  assert.equal(canAccessModule('accounts', 'fees'), true);
  assert.equal(canAccessModule('accounts', 'security'), false);
});

test('document permissions separate payroll and security records', () => {
  const hr = saveDemoSession(getDemoAccount('staff', 'hr'), makeStorage());
  const accounts = saveDemoSession(getDemoAccount('staff', 'accounts'), makeStorage());
  const security = saveDemoSession(getDemoAccount('staff', 'security'), makeStorage());
  assert.equal(accessRoleForSession(hr), 'hr');
  assert.equal(canAccessDocument(hr, 'payslip'), true);
  assert.equal(canAccessDocument(hr, 'visitor-pass'), false);
  assert.equal(canAccessDocument(accounts, 'payslip'), true);
  assert.equal(canAccessDocument(accounts, 'visitor-pass'), false);
  assert.equal(canAccessDocument(security, 'visitor-pass'), true);
});
