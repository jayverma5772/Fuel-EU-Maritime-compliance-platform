"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplyBankedSurplusUseCase = void 0;
class ApplyBankedSurplusUseCase {
    constructor(repo) {
        this.repo = repo;
    }
    // deficit should be positive: amount needed to cover
    async execute(year, deficit) {
        const result = await this.repo.applyBankedSurplus(year, deficit);
        return result; // { cb_before, applied, cb_after }
    }
}
exports.ApplyBankedSurplusUseCase = ApplyBankedSurplusUseCase;
