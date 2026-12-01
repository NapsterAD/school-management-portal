export const DEMO_SESSION_KEY = 'northstar-demo-session-v1';

export const STAFF_ROLES = [
  { id: 'admin', label: 'School administrator', shortLabel: 'Administrator', name: 'Neha Rao', email: 'admin@northstar.edu', password: 'admin123' },
  { id: 'admissions', label: 'Admissions officer', shortLabel: 'Admissions', name: 'Rohan Nair', email: 'admissions@northstar.edu', password: 'admissions123' },
  { id: 'accounts', label: 'Accounts officer', shortLabel: 'Accounts', name: 'Kavya Iyer', email: 'accounts@northstar.edu', password: 'accounts123' },
  { id: 'transport', label: 'Transport coordinator', shortLabel: 'Transport', name: 'Imran Khan', email: 'transport@northstar.edu', password: 'transport123' },
  { id: 'hr', label: 'HR officer', shortLabel: 'HR', name: 'Meera Das', email: 'hr@northstar.edu', password: 'hr123' },
  { id: 'security', label: 'Security desk', shortLabel: 'Security', name: 'Ajay Singh', email: 'security@northstar.edu', password: 'security123' },
  { id: 'analyst', label: 'Data analyst', shortLabel: 'Analyst', name: 'Devika Sen', email: 'analyst@northstar.edu', password: 'analyst123' },
];

export const ROLE_MODULES = {
  teacher: ['learning', 'exams'],
  admin: ['admissions', 'learning', 'exams', 'fees', 'transport', 'hr', 'security', 'documents', 'analytics'],
  admissions: ['admissions'],
  accounts: ['fees', 'documents'],
  transport: ['transport'],
  hr: ['hr', 'documents'],
  security: ['security', 'documents'],
  analyst: ['analytics'],
};

const portalAccounts = {
  parent: { label: 'Parent', name: 'Ritika Kumar', email: 'parent@northstar.edu', password: 'parent123' },
  teacher: { label: 'Teacher', name: 'Arjun Mehta', email: 'teacher@northstar.edu', password: 'teacher123' },
};

function browserSessionStorage() {
  return typeof window === 'undefined' ? null : window.sessionStorage;
}

export function getStaffRole(id = 'admin') {
  return STAFF_ROLES.find(role => role.id === id) ?? STAFF_ROLES[0];
}

export function getDemoAccount(role, staffRole = 'admin') {
  if (role === 'staff') {
    const selected = getStaffRole(staffRole);
    return {
      role: 'staff',
      staffRole: selected.id,
      roleLabel: selected.shortLabel,
      name: selected.name,
      email: selected.email,
      password: selected.password,
    };
  }

  const account = portalAccounts[role] ?? portalAccounts.parent;
  return { role: portalAccounts[role] ? role : 'parent', roleLabel: account.label, ...account };
}

export function credentialsMatch(role, staffRole, email, password) {
  const account = getDemoAccount(role, staffRole);
  return email.trim().toLowerCase() === account.email && password === account.password;
}

export function saveDemoSession(account, storage = browserSessionStorage()) {
  if (!storage) return null;
  const session = {
    role: account.role,
    staffRole: account.role === 'staff' ? getStaffRole(account.staffRole).id : undefined,
    roleLabel: account.roleLabel,
    email: account.email,
    name: account.name,
    issuedAt: new Date().toISOString(),
  };
  try {
    storage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    return session;
  } catch {
    return null;
  }
}

export function readDemoSession(storage = browserSessionStorage()) {
  if (!storage) return null;
  try {
    const value = JSON.parse(storage.getItem(DEMO_SESSION_KEY) ?? 'null');
    if (!value || !['parent', 'teacher', 'staff'].includes(value.role) || !value.email || !value.name) return null;
    if (value.role === 'staff' && !STAFF_ROLES.some(role => role.id === value.staffRole)) return null;
    return value;
  } catch {
    return null;
  }
}

export function clearDemoSession(storage = browserSessionStorage()) {
  try {
    storage?.removeItem(DEMO_SESSION_KEY);
  } catch {
    // A failed browser-storage cleanup must not block the visible sign-out flow.
  }
}

export function accessRoleForSession(session) {
  if (session?.role === 'teacher') return 'teacher';
  if (session?.role === 'staff') return getStaffRole(session.staffRole).id;
  return null;
}

export function modulesForRole(role) {
  return ROLE_MODULES[role] ?? [];
}

export function canAccessModule(role, moduleId) {
  return modulesForRole(role).includes(moduleId);
}

export function canAccessDocument(session, type) {
  const role = accessRoleForSession(session);
  if (role === 'admin') return true;
  if (['payslip', 'salary-format'].includes(type)) return role === 'hr' || role === 'accounts';
  if (['student-gate-pass', 'visitor-pass'].includes(type)) return role === 'security';
  return false;
}

export function isReadOnlyRole(role) {
  return role === 'analyst';
}
