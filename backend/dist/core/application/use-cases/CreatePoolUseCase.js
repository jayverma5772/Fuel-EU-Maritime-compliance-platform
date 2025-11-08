"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePoolUseCase = void 0;
class CreatePoolUseCase {
    constructor(poolRepo) {
        this.poolRepo = poolRepo;
    }
    async execute(year, members) {
        return this.poolRepo.createPool(year, members);
    }
}
exports.CreatePoolUseCase = CreatePoolUseCase;
