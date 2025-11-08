"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetRouteComparisonUseCase = void 0;
class GetRouteComparisonUseCase {
    constructor(routeRepository) {
        this.routeRepository = routeRepository;
    }
    async execute() {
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
exports.GetRouteComparisonUseCase = GetRouteComparisonUseCase;
