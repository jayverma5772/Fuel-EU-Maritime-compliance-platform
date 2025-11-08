"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetComplianceBalanceUseCase = void 0;
class GetComplianceBalanceUseCase {
    constructor(repo) {
        this.repo = repo;
    }
    async execute(year) {
        const cb = await this.repo.getCb(year);
        return { year, cb };
    }
}
exports.GetComplianceBalanceUseCase = GetComplianceBalanceUseCase;
