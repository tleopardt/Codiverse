import type { StoreItem, Slot, Certificate } from './types';

export interface IStoreService {
  getAllItems(): Promise<StoreItem[]>;
  getOwnedItemIds(): Promise<string[]>;
  purchaseItem(
    itemId: string,
  ): Promise<{ success: boolean; coinsLeft: number }>;
  useHint(
    stepId: string,
  ): Promise<{ success: boolean; coinsLeft: number; hint: string }>;
  equipItem(slot: Slot, itemId: string): Promise<void>;
  getEquipped(): Promise<Partial<Record<Slot, string>>>;
  getCertificates(): Promise<Certificate[]>;
  redeemCertificate(
    courseId: string,
  ): Promise<{ success: boolean; pdfPath?: string }>;
  purchaseStreakFreeze(): Promise<{
    success: boolean;
    coinsLeft: number;
    freezesLeft: number;
  }>;
}
