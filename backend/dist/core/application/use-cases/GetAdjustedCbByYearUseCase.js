"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAdjustedCbByYearUseCase = void 0;
class GetAdjustedCbByYearUseCase {
    constructor(poolRepo) {
        this.poolRepo = poolRepo;
    }
    async execute(year) {
        return this.poolRepo.getAdjustedCbByYear(year);
    }
}
exports.GetAdjustedCbByYearUseCase = GetAdjustedCbByYearUseCase;
