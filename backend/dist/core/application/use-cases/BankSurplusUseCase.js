"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankSurplusUseCase = void 0;
class BankSurplusUseCase {
    constructor(repo) {
        this.repo = repo;
    }
    // amount should be positive to bank
    async execute(year, amount) {
        const result = await this.repo.bankSurplus(year, amount);
        return result; // { cb_before, applied, cb_after }
    }
}
exports.BankSurplusUseCase = BankSurplusUseCase;
