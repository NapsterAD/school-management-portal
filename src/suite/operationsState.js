export const OPERATIONS_STORAGE_KEY = 'northstar-operations-demo-v1';

export const initialOperationsState = {
  version: 1,
  applicationStages: {},
  courseReviews: {},
  examReviews: {},
  feeRequests: {},
  routeNotes: {},
  hrCases: {},
  visitorReviews: {},
  visitorPasses: [],
  audit: [],
};

function browserLocalStorage() {
  return typeof window === 'undefined' ? null : window.localStorage;
}

export function readOperationsState(storage = browserLocalStorage()) {
  if (!storage) return structuredClone(initialOperationsState);
  try {
    const saved = JSON.parse(storage.getItem(OPERATIONS_STORAGE_KEY) ?? 'null');
    if (!saved || typeof saved !== 'object') return structuredClone(initialOperationsState);
    return {
      ...structuredClone(initialOperationsState),
      ...saved,
      audit: Array.isArray(saved.audit) ? saved.audit : [],
      visitorPasses: Array.isArray(saved.visitorPasses) ? saved.visitorPasses : [],
    };
  } catch {
    return structuredClone(initialOperationsState);
  }
}

export function applyOperationsChange(state, change) {
  const next = structuredClone(state ?? initialOperationsState);
  const { kind, entityId, payload = {}, audit } = change;

  if (kind === 'application-stage') next.applicationStages[entityId] = payload;
  else if (kind === 'course-review') next.courseReviews[entityId] = payload;
  else if (kind === 'exam-review') next.examReviews[entityId] = payload;
  else if (kind === 'fee-request') next.feeRequests[entityId] = payload;
  else if (kind === 'route-note') next.routeNotes[entityId] = payload;
  else if (kind === 'hr-case') next.hrCases[entityId] = payload;
  else if (kind === 'visitor-review') next.visitorReviews[entityId] = payload;
  else if (kind === 'visitor-pass') next.visitorPasses = [payload, ...next.visitorPasses].slice(0, 25);
  else throw new Error(`Unsupported operations change: ${kind}`);

  if (audit) next.audit = [audit, ...next.audit].slice(0, 60);
  return next;
}

export function writeOperationsChange(change, actor, storage = browserLocalStorage()) {
  if (!storage) return null;
  const audit = {
    id: change.auditId ?? globalThis.crypto?.randomUUID?.() ?? String(Date.now()),
    at: change.at ?? new Date().toISOString(),
    actor: actor.name,
    role: actor.roleLabel ?? actor.staffRole ?? actor.role,
    module: change.module,
    entityId: change.entityId,
    summary: change.summary,
  };
  const next = applyOperationsChange(readOperationsState(storage), { ...change, audit });
  try {
    storage.setItem(OPERATIONS_STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}
