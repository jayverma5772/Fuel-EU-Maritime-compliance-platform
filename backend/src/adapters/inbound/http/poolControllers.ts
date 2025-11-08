import { Request, Response } from 'express';
import { InMemoryPoolRepository } from '../../outbound/memory/InMemoryPoolRepository';
import { PoolMember } from '../../../core/domain/Pool';

const repo = new InMemoryPoolRepository();

export const getAdjustedCbController = async (req: Request, res: Response) => {
  try {
    const year = parseInt(req.params.year);
    if (isNaN(year)) {
      return res.status(400).json({ message: 'Invalid year parameter' });
    }
    const result = await repo.getAdjustedCbByYear(year);
    res.json(Object.fromEntries(result));
  } catch (err) {
    res.status(500).json({ message: 'Error getting adjusted CB' });
  }
};

export const createPoolController = async (req: Request, res: Response) => {
  try {
    const { year, members } = req.body;
    if (!year || !Array.isArray(members)) {
      return res.status(400).json({ message: 'Invalid request body' });
    }

    // Transform the input members to include before/after CBs
    const poolMembers: PoolMember[] = members.map(m => ({
      shipId: m.shipId,
      cbBefore: m.adjustedCb,
      cbAfter: m.adjustedCb // Initially same as before, could be adjusted by pooling logic
    }));

    const result = await repo.createPool(year, poolMembers);
    res.json(result);
  } catch (err: any) {
    res.status(err.message === 'Invalid pool configuration' ? 400 : 500)
       .json({ message: err.message || 'Error creating pool' });
  }
};

export const getPoolsByYearController = async (req: Request, res: Response) => {
  try {
    const year = parseInt(req.params.year);
    if (isNaN(year)) {
      return res.status(400).json({ message: 'Invalid year parameter' });
    }
    const pools = await repo.getPoolsByYear(year);
    res.json(pools);
  } catch (err) {
    res.status(500).json({ message: 'Error getting pools' });
  }
};