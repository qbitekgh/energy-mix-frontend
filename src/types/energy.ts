export interface FuelShare {
  fuel: string;
  averagePercentage: number;
}

export interface DailyEnergyMix {
  date: string; // ISO date, np. "2026-07-17"
  fuelShares: FuelShare[];
  cleanEnergyPercentage: number;
}

export interface EnergyMixResponse {
  days: DailyEnergyMix[];
}

export interface OptimalWindowResponse {
  start: string; // ISO instant, np. "2026-07-18T02:00:00Z"
  end: string;
  averageCleanEnergyPercentage: number;
}