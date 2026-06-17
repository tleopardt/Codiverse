export const ECONOMY = {
  dailyEnergyMax: 5,
  energyResetMs: 24 * 60 * 60 * 1000,
  coinsPerStep: 20,
  hintCost: 10,
  streakFreezeCost: 50,
  energyRefillCost: 30,
  certificateCost: 500,
  questStepsTarget: 3,
  questCoinsTarget: 50,
  // Escalating daily login bonus coins: index = loginStreak - 1 (capped at last)
  loginBonusByDay: [10, 15, 20, 25, 35, 45, 60] as const,
} as const;
