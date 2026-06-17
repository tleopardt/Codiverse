import { createMMKV } from 'react-native-mmkv';
import type { IAuthService } from '@/services/AuthService';
import type { AuthSession } from '@/services/types';

const storage = createMMKV({ id: 'auth' });
const SESSION_KEY = 'session';

export class LocalAuthService implements IAuthService {
  private makeSession(name: string, email: string): AuthSession {
    return { userId: `local_${Date.now()}`, email, name, token: 'mock_token' };
  }

  async login(email: string, _password: string): Promise<AuthSession> {
    const session = this.makeSession(email.split('@')[0], email);
    storage.set(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  async loginWithGoogle(): Promise<AuthSession> {
    const session = this.makeSession('Google User', 'user@gmail.com');
    storage.set(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  async loginWithApple(): Promise<AuthSession> {
    const session = this.makeSession('Apple User', 'user@icloud.com');
    storage.set(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  async loginWithBiometrics(): Promise<AuthSession> {
    const raw = storage.getString(SESSION_KEY);
    if (!raw) throw new Error('No saved session');
    return JSON.parse(raw);
  }

  async register(
    name: string,
    email: string,
    _password: string,
  ): Promise<AuthSession> {
    const session = this.makeSession(name, email);
    storage.set(SESSION_KEY, JSON.stringify(session));
    return session;
  }

  async logout(): Promise<void> {
    storage.remove(SESSION_KEY);
  }

  async getSession(): Promise<AuthSession | null> {
    const raw = storage.getString(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  async isBiometricsEnabled(): Promise<boolean> {
    return storage.getBoolean('biometrics') ?? false;
  }

  async setBiometricsEnabled(enabled: boolean): Promise<void> {
    storage.set('biometrics', enabled);
  }

  async deleteAccount(): Promise<void> {
    storage.clearAll();
  }
}
