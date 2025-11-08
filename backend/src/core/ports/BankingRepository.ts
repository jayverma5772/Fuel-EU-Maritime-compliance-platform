import { BankingRecord } from '../domain/BankingRecord';

export interface BankingRepository {
  getCb(year: number): Promise<number>;
  bankSurplus(year: number, amount: number): Promise<{ cb_before: number; applied: number; cb_after: number }>;
  applyBankedSurplus(year: number, deficit: number): Promise<{ cb_before: number; applied: number; cb_after: number }>;
}