import { Injectable, signal } from '@angular/core';

const SESSION_KEY = 'pi-demo-session';

export interface DemoUser {
  name: string;
  email: string;
  role: string;
  avatarInitial: string;
}

const demoUser: DemoUser = {
  name: 'Jordan Ávila',
  email: 'jordan.avila@performanceinsights-demo.org',
  role: 'Administrator',
  avatarInitial: 'J',
};

/**
 * Mock authentication only — no real backend, no real credentials are ever
 * validated or stored. This exists purely to gate the back-office demo
 * behind a login screen, matching the real product's UX pattern.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly isAuthenticatedSignal = signal(sessionStorage.getItem(SESSION_KEY) === 'true');

  readonly isAuthenticated = this.isAuthenticatedSignal.asReadonly();
  readonly currentUser = signal<DemoUser | null>(
    sessionStorage.getItem(SESSION_KEY) === 'true' ? demoUser : null,
  );

  login(): void {
    sessionStorage.setItem(SESSION_KEY, 'true');
    this.isAuthenticatedSignal.set(true);
    this.currentUser.set(demoUser);
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
    this.isAuthenticatedSignal.set(false);
    this.currentUser.set(null);
  }
}
