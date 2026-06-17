import { createMMKV } from 'react-native-mmkv';
import type { IStoreService } from '@/services/StoreService';
import type { StoreItem, Slot, Certificate } from '@/services/types';
import { STORE_ITEMS, COURSES } from '@/data/courses';
import { ECONOMY } from '@/config/economy';
import { sharedLocalProgress } from '@/services/impl/local/LocalProgressService';

const storage = createMMKV({ id: 'store' });

export class LocalStoreService implements IStoreService {
  async getAllItems(): Promise<StoreItem[]> {
    return STORE_ITEMS;
  }

  async getOwnedItemIds(): Promise<string[]> {
    const state = await sharedLocalProgress.getUserState();
    return state.ownedItems;
  }

  async purchaseItem(
    itemId: string,
  ): Promise<{ success: boolean; coinsLeft: number }> {
    const state = await sharedLocalProgress.getUserState();
    const item = STORE_ITEMS.find(i => i.id === itemId);
    if (
      !item ||
      state.coins < item.price ||
      state.ownedItems.includes(itemId)
    ) {
      return { success: false, coinsLeft: state.coins };
    }
    const coins = state.coins - item.price;
    const ownedItems = [...state.ownedItems, itemId];
    await sharedLocalProgress.updateUserState({ coins, ownedItems });
    return { success: true, coinsLeft: coins };
  }

  async useHint(
    stepId: string,
  ): Promise<{ success: boolean; coinsLeft: number; hint: string }> {
    const state = await sharedLocalProgress.getUserState();
    if (state.coins < ECONOMY.hintCost) {
      return { success: false, coinsLeft: state.coins, hint: '' };
    }
    const step = COURSES.flatMap(c => c.steps).find(s => s.id === stepId);
    const hint = step?.lesson.hint ?? 'Think carefully about the syntax!';
    await sharedLocalProgress.updateUserState({
      coins: state.coins - ECONOMY.hintCost,
    });
    // Re-read to return the authoritative balance after the write
    const fresh = await sharedLocalProgress.getUserState();
    return { success: true, coinsLeft: fresh.coins, hint };
  }

  async equipItem(slot: Slot, itemId: string): Promise<void> {
    const state = await sharedLocalProgress.getUserState();
    const equippedItems = { ...state.equippedItems, [slot]: itemId };
    await sharedLocalProgress.updateUserState({ equippedItems });
  }

  async getEquipped(): Promise<Partial<Record<Slot, string>>> {
    const state = await sharedLocalProgress.getUserState();
    return state.equippedItems;
  }

  async getCertificates(): Promise<Certificate[]> {
    const state = await sharedLocalProgress.getUserState();
    return COURSES.map(course => {
      const completedIndex = state.progress[course.id] ?? -1;
      const isUnlocked = completedIndex >= course.steps.length - 1;
      return {
        id: `cert-${course.id}`,
        courseId: course.id,
        language: course.language,
        title: `${course.title}: Certificate`,
        cost: ECONOMY.certificateCost,
        isOwned: storage.getBoolean(`cert-${course.id}`) ?? false,
        isUnlocked,
      };
    });
  }

  async redeemCertificate(
    courseId: string,
  ): Promise<{ success: boolean; pdfPath?: string }> {
    // Single read covers both cert eligibility and current coin balance
    const state = await sharedLocalProgress.getUserState();
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return { success: false };
    const completedIndex = state.progress[courseId] ?? -1;
    const isUnlocked = completedIndex >= course.steps.length - 1;
    const isOwned = storage.getBoolean(`cert-${courseId}`) ?? false;
    const cost = ECONOMY.certificateCost;
    if (!isUnlocked || isOwned || state.coins < cost) {
      return { success: false };
    }
    await sharedLocalProgress.updateUserState({ coins: state.coins - cost });
    storage.set(`cert-${courseId}`, true);
    return { success: true };
  }

  async purchaseStreakFreeze(): Promise<{
    success: boolean;
    coinsLeft: number;
    freezesLeft: number;
  }> {
    const state = await sharedLocalProgress.getUserState();
    if (state.coins < ECONOMY.streakFreezeCost) {
      return { success: false, coinsLeft: state.coins, freezesLeft: state.streakFreezes ?? 0 };
    }
    await sharedLocalProgress.updateUserState({
      coins: state.coins - ECONOMY.streakFreezeCost,
      streakFreezes: (state.streakFreezes ?? 0) + 1,
    });
    const fresh = await sharedLocalProgress.getUserState();
    return { success: true, coinsLeft: fresh.coins, freezesLeft: fresh.streakFreezes };
  }
}
