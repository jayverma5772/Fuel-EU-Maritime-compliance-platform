import { Request, Response } from 'express';
import { InMemoryBankingRepository } from '../../outbound/memory/InMemoryBankingRepository';
import { GetComplianceBalanceUseCase } from '../../../core/application/use-cases/GetComplianceBalanceUseCase';
import { BankSurplusUseCase } from '../../../core/application/use-cases/BankSurplusUseCase';
import { ApplyBankedSurplusUseCase } from '../../../core/application/use-cases/ApplyBankedSurplusUseCase';

const repo = new InMemoryBankingRepository();
const getCbUseCase = new GetComplianceBalanceUseCase(repo);
const bankUseCase = new BankSurplusUseCase(repo);
const applyUseCase = new ApplyBankedSurplusUseCase(repo);

export const getCbController = async (req: Request, res: Response) => {
  try {
    const year = parseInt(req.query.year as string) || new Date().getFullYear();
    const result = await getCbUseCase.execute(year);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Error getting CB' });
  }
};

export const bankSurplusController = async (req: Request, res: Response) => {
  try {
    const year = parseInt(req.body.year);
    const amount = Number(req.body.amount);
    if (!year || isNaN(amount)) return res.status(400).json({ message: 'Invalid payload' });
    const result = await bankUseCase.execute(year, amount);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Error banking surplus' });
  }
};

export const applyBankedController = async (req: Request, res: Response) => {
  try {
    const year = parseInt(req.body.year);
    const deficit = Number(req.body.deficit);
    if (!year || isNaN(deficit)) return res.status(400).json({ message: 'Invalid payload' });
    const result = await applyUseCase.execute(year, deficit);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Error applying banked surplus' });
  }
};