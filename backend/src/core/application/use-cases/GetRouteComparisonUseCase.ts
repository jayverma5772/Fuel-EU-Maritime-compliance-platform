import { Route } from '../../domain/Route';
import { RouteRepository } from '../../ports/RouteRepository';

interface RouteComparison {
  routeId: string;
  baselineGhgIntensity: number;
  comparisonGhgIntensity: number;
}

export class GetRouteComparisonUseCase {
  constructor(private routeRepository: RouteRepository) {}

  async execute(): Promise<RouteComparison[]> {
    const routes = await this.routeRepository.findAll();
    
    // Find the baseline route
    const baseline = routes.find(route => route.isBaseline);
    if (!baseline) {
        return [];
    }

    // Compare each non-baseline route with the baseline
      const comparisons = routes
      .filter(route => !route.isBaseline)
      .map(route => ({
        routeId: route.routeId,
        baselineGhgIntensity: baseline.ghgIntensity,
        comparisonGhgIntensity: route.ghgIntensity
        }));

      console.log('Comparisons:', comparisons); // Debug log
      return comparisons;
  }
}