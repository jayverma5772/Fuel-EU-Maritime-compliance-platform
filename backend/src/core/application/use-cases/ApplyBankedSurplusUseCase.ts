import { BankingRepository } from '../../ports/BankingRepository';

export class ApplyBankedSurplusUseCase {
  constructor(private repo: BankingRepository) {}

  // deficit should be positive: amount needed to cover
  async execute(year: number, deficit: number) {
    const result = await this.repo.applyBankedSurplus(year, deficit);
    return result; // { cb_before, applied, cb_after }
  }
}