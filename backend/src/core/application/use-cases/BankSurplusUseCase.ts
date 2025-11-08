import { BankingRepository } from '../../ports/BankingRepository';

export class BankSurplusUseCase {
  constructor(private repo: BankingRepository) {}

  // amount should be positive to bank
  async execute(year: number, amount: number) {
    const result = await this.repo.bankSurplus(year, amount);
    return result; // { cb_before, applied, cb_after }
  }
}