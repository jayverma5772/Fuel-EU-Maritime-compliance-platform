import { Request, Response } from 'express';
import { GetRoutesUseCase } from '../../../core/application/use-cases/GetRoutesUseCase';
import { GetRouteComparisonUseCase } from '../../../core/application/use-cases/GetRouteComparisonUseCase';
import { RouteRepository } from '../../../core/ports/RouteRepository';

let routeRepo: RouteRepository;
export const initializeControllers = (repository: RouteRepository) => {
  routeRepo = repository;
};

export const getRoutesController = async (req: Request, res: Response) => {
  try {
    const getRoutesUseCase = new GetRoutesUseCase(routeRepo);
    const routes = await getRoutesUseCase.execute();
    res.json(routes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching routes' });
  }
};

export const getRouteComparisonController = async (req: Request, res: Response) => {
  try {
    const getRouteComparisonUseCase = new GetRouteComparisonUseCase(routeRepo);
    const comparisons = await getRouteComparisonUseCase.execute();
    res.json(comparisons);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching route comparisons' });
  }
};