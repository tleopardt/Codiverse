import type { AuthSession } from './types';

export interface IAuthService {
  login(email: string, password: string): Promise<AuthSession>;
  loginWithGoogle(): Promise<AuthSession>;
  loginWithApple(): Promise<AuthSession>;
  loginWithBiometrics(): Promise<AuthSession>;
  register(name: string, email: string, password: string): Promise<AuthSession>;
  logout(): Promise<void>;
  getSession(): Promise<AuthSession | null>;
  isBiometricsEnabled(): Promise<boolean>;
  setBiometricsEnabled(enabled: boolean): Promise<void>;
  deleteAccount(): Promise<void>;
}
