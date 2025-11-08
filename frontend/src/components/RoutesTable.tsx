import { useEffect, useState } from 'react';

export interface Route {
  routeId: string;
  vesselType: string;
  fuelType: string;
  year: number;
  ghgIntensity: number;
  fuelConsumption: number;
  distance: number;
  totalEmissions: number;
  isBaseline?: boolean;
}

export const RoutesTable = () => {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    vesselType: '',
    fuelType: '',
    year: ''
  });

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/routes');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data: Route[] = await response.json();
        setRoutes(data);
      } catch (err) {
        setError('Failed to fetch routes');
      } finally {
        setLoading(false);
      }
    };

    fetchRoutes();
  }, []);

  const handleSetBaseline = async (routeId: string) => {
    try {
      const response = await fetch(`http://localhost:3001/api/routes/${routeId}/baseline`, {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Failed to set baseline');
      // Refresh routes after setting baseline
      const updatedRoutes = await fetch('http://localhost:3001/api/routes').then(res => res.json());
      setRoutes(updatedRoutes);
    } catch (err) {
      setError('Failed to set baseline');
      console.error('Error setting baseline:', err);
    }
  };

  // Get unique values for filters
  const uniqueVesselTypes = [...new Set(routes.map(route => route.vesselType))];
  const uniqueFuelTypes = [...new Set(routes.map(route => route.fuelType))];
  const uniqueYears = [...new Set(routes.map(route => route.year))];

  // Filter routes based on selected filters
  const filteredRoutes = routes.filter(route => {
    return (!filters.vesselType || route.vesselType === filters.vesselType) &&
           (!filters.fuelType || route.fuelType === filters.fuelType) &&
           (!filters.year || route.year === parseInt(filters.year));
  });

  if (loading) {
    return <p className="text-center text-gray-400">Loading routes...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex gap-4 p-4 bg-gray-800/30 rounded-lg backdrop-blur-sm">
        <div className="flex-1">
          <label className="block text-sm font-medium text-blue-300 mb-1">Vessel Type</label>
          <select
            className="w-full bg-gray-900/50 border border-gray-700 rounded-md px-3 py-2 text-sm text-white"
            value={filters.vesselType}
            onChange={(e) => setFilters(prev => ({ ...prev, vesselType: e.target.value }))}
          >
            <option value="">All Vessels</option>
            {uniqueVesselTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-blue-300 mb-1">Fuel Type</label>
          <select
            className="w-full bg-gray-900/50 border border-gray-700 rounded-md px-3 py-2 text-sm text-white"
            value={filters.fuelType}
            onChange={(e) => setFilters(prev => ({ ...prev, fuelType: e.target.value }))}
          >
            <option value="">All Fuels</option>
            {uniqueFuelTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-blue-300 mb-1">Year</label>
          <select
            className="w-full bg-gray-900/50 border border-gray-700 rounded-md px-3 py-2 text-sm text-white"
            value={filters.year}
            onChange={(e) => setFilters(prev => ({ ...prev, year: e.target.value }))}
          >
            <option value="">All Years</option>
            {uniqueYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl shadow-xl">
        <table className="min-w-full divide-y divide-gray-700/50 bg-gray-800/50 backdrop-blur-sm">
          <thead className="bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-blue-900/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Route ID</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Vessel Type</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Fuel Type</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Year</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">GHG Intensity</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Fuel Consumption</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Distance</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Total Emissions</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/30">
            {filteredRoutes.map((route) => (
              <tr 
                key={route.routeId} 
                className="transition-colors duration-200 hover:bg-blue-900/20"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-300">{route.routeId}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{route.vesselType}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    route.fuelType === 'HFO' ? 'bg-red-900/50 text-red-200' :
                    route.fuelType === 'LNG' ? 'bg-green-900/50 text-green-200' :
                    'bg-yellow-900/50 text-yellow-200'
                  }`}>
                    {route.fuelType}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{route.year}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`font-medium ${
                    route.ghgIntensity > 92 ? 'text-red-400' :
                    route.ghgIntensity > 89 ? 'text-yellow-400' :
                    'text-green-400'
                  }`}>
                    {route.ghgIntensity} gCO₂e/MJ
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{route.fuelConsumption} t</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{route.distance} km</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{route.totalEmissions} t</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {!route.isBaseline && (
                    <button
                      onClick={() => handleSetBaseline(route.routeId)}
                      className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md transition-colors"
                    >
                      Set Baseline
                    </button>
                  )}
                  {route.isBaseline && (
                    <span className="px-3 py-1 bg-green-600/30 text-green-300 text-xs rounded-md">
                      Baseline
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};