'use client';

// Utilidades de autenticación simulada para el prototipo

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem('auth') === 'true';
}

export function login(email: string, password: string): boolean {
  // Simulación - acepta cualquier credencial
  if (email && password) {
    localStorage.setItem('auth', 'true');
    localStorage.setItem('userEmail', email);
    return true;
  }
  return false;
}

export function logout(): void {
  localStorage.removeItem('auth');
  localStorage.removeItem('userEmail');
}

export function getUserEmail(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('userEmail');
}
