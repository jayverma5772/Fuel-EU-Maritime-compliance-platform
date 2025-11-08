import { BankingRepository } from '../../ports/BankingRepository';

export class GetComplianceBalanceUseCase {
  constructor(private repo: BankingRepository) {}

  async execute(year: number) {
    const cb = await this.repo.getCb(year);
    return { year, cb };
  }
}