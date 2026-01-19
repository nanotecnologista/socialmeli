import type { AuthUser } from '@/types';

const SESSION_KEY = 'socialmeli.session.v1';

export function loadSession(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthUser;
    if (!parsed || typeof parsed.id !== 'number') return null;
    // Backward-compat: older builds stored BUYER; backend uses CUSTOMER.
    const roles = Array.isArray((parsed as any).roles) ? (parsed as any).roles : [];
    const migratedRoles = roles.map((r: unknown) => (String(r).toUpperCase() === 'BUYER' ? 'CUSTOMER' : String(r).toUpperCase()));
    if (JSON.stringify(roles) !== JSON.stringify(migratedRoles)) {
      const migrated = { ...(parsed as any), roles: migratedRoles };
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(migrated));
      return migrated as AuthUser;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveSession(session: AuthUser): void {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

