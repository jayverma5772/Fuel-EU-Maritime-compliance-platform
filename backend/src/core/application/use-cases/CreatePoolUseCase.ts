import { Pool, PoolMember } from "../../domain/Pool";
import { PoolRepository } from "../../ports/PoolRepository";

export class CreatePoolUseCase {
  constructor(private poolRepo: PoolRepository) {}

  async execute(year: number, members: PoolMember[]): Promise<Pool> {
    return this.poolRepo.createPool(year, members);
  }
}