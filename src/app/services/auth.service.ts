import { Injectable, computed, signal } from '@angular/core';

const STORAGE_KEY = 'xdice.session';
const DEMO_USER = 'master';
const DEMO_PASSWORD = 'xdice123';

function readSession(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeSession(user: string | null): void {
  try {
    if (user) {
      localStorage.setItem(STORAGE_KEY, user);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Sin almacenamiento, la sesión solo dura hasta recargar la página.
  }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUser = signal<string | null>(readSession());

  readonly user = this.currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  login(user: string, password: string): boolean {
    if (user !== DEMO_USER || password !== DEMO_PASSWORD) {
      return false;
    }
    this.currentUser.set(user);
    writeSession(user);
    return true;
  }

  logout(): void {
    this.currentUser.set(null);
    writeSession(null);
  }
}