"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyBankedController = exports.bankSurplusController = exports.getCbController = void 0;
const InMemoryBankingRepository_1 = require("../../outbound/memory/InMemoryBankingRepository");
const GetComplianceBalanceUseCase_1 = require("../../../core/application/use-cases/GetComplianceBalanceUseCase");
const BankSurplusUseCase_1 = require("../../../core/application/use-cases/BankSurplusUseCase");
const ApplyBankedSurplusUseCase_1 = require("../../../core/application/use-cases/ApplyBankedSurplusUseCase");
const repo = new InMemoryBankingRepository_1.InMemoryBankingRepository();
const getCbUseCase = new GetComplianceBalanceUseCase_1.GetComplianceBalanceUseCase(repo);
const bankUseCase = new BankSurplusUseCase_1.BankSurplusUseCase(repo);
const applyUseCase = new ApplyBankedSurplusUseCase_1.ApplyBankedSurplusUseCase(repo);
const getCbController = async (req, res) => {
    try {
        const year = parseInt(req.query.year) || new Date().getFullYear();
        const result = await getCbUseCase.execute(year);
        res.json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Error getting CB' });
    }
};
exports.getCbController = getCbController;
const bankSurplusController = async (req, res) => {
    try {
        const year = parseInt(req.body.year);
        const amount = Number(req.body.amount);
        if (!year || isNaN(amount))
            return res.status(400).json({ message: 'Invalid payload' });
        const result = await bankUseCase.execute(year, amount);
        res.json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Error banking surplus' });
    }
};
exports.bankSurplusController = bankSurplusController;
const applyBankedController = async (req, res) => {
    try {
        const year = parseInt(req.body.year);
        const deficit = Number(req.body.deficit);
        if (!year || isNaN(deficit))
            return res.status(400).json({ message: 'Invalid payload' });
        const result = await applyUseCase.execute(year, deficit);
        res.json(result);
    }
    catch (err) {
        res.status(500).json({ message: 'Error applying banked surplus' });
    }
};
exports.applyBankedController = applyBankedController;
