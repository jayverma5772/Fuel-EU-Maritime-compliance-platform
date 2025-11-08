import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions
} from 'chart.js';
import annotationPlugin from 'chartjs-plugin-annotation';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  annotationPlugin
);

interface RouteComparison {
  routeId: string;
  baselineGhgIntensity: number;
  comparisonGhgIntensity: number;
  percentDifference?: number;
  isCompliant?: boolean;
}

const BASE_INTENSITY = 91.16;
const TARGET_GHG_INTENSITY = BASE_INTENSITY * 0.98; // 2% below 91.16

export const CompareTab = () => {
  const [comparisons, setComparisons] = useState<RouteComparison[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchComparisons = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/routes/comparison');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        
        // Calculate percentDifference and isCompliant
        const processedData = data.map((comparison: RouteComparison) => ({
          ...comparison,
          percentDifference: ((comparison.comparisonGhgIntensity - comparison.baselineGhgIntensity) / comparison.baselineGhgIntensity) * 100,
          isCompliant: comparison.comparisonGhgIntensity <= TARGET_GHG_INTENSITY
        }));
        
        setComparisons(processedData);
      } catch (err) {
        setError('Failed to fetch comparison data');
      } finally {
        setLoading(false);
      }
    };

    fetchComparisons();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-400">Loading comparisons...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  if (comparisons.length === 0) {
    return <p className="text-center text-gray-400">No comparisons available.</p>;
  }

  const minGhg = Math.min(
    ...comparisons.flatMap(c => [c.baselineGhgIntensity, c.comparisonGhgIntensity]),
    TARGET_GHG_INTENSITY
  );

  const maxGhg = Math.max(
    ...comparisons.flatMap(c => [c.baselineGhgIntensity, c.comparisonGhgIntensity]),
    TARGET_GHG_INTENSITY
  );

  const chartData: ChartData<'bar'> = {
    labels: comparisons.map(c => c.routeId),
    datasets: [
      {
        label: 'Baseline GHG Intensity',
        data: comparisons.map(c => c.baselineGhgIntensity),
        backgroundColor: 'rgba(59, 130, 246, 0.7)', // blue-600
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1
      },
      {
        label: 'Comparison GHG Intensity',
        data: comparisons.map(c => c.comparisonGhgIntensity),
        backgroundColor: comparisons.map(c => 
          c.isCompliant ? 'rgba(34, 197, 94, 0.7)' : 'rgba(239, 68, 68, 0.7)' // green-600 : red-600
        ),
        borderColor: comparisons.map(c =>
          c.isCompliant ? 'rgba(34, 197, 94, 1)' : 'rgba(239, 68, 68, 1)'
        ),
        borderWidth: 1
      }
    ]
  };

  const chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: false,
        min: Math.floor(minGhg * 0.95), // Add 5% padding
        max: Math.ceil(maxGhg * 1.05),
        title: {
          display: true,
          text: 'GHG Intensity (gCOe/MJ)',
          color: '#93c5fd' // blue-300
        },
        ticks: {
          color: '#93c5fd' // blue-300
        },
        grid: {
          color: 'rgba(147, 197, 253, 0.1)' // blue-300 with opacity
        }
      },
      x: {
        title: {
          display: true,
          text: 'Route ID',
          color: '#93c5fd' // blue-300
        },
        ticks: {
          color: '#93c5fd' // blue-300
        },
        grid: {
          color: 'rgba(147, 197, 253, 0.1)' // blue-300 with opacity
        }
      }
    },
    plugins: {
      legend: {
        labels: {
          color: '#93c5fd' // blue-300
        }
      },
      annotation: {
        annotations: {
          targetLine: {
            type: 'line' as const,
            yMin: TARGET_GHG_INTENSITY,
            yMax: TARGET_GHG_INTENSITY,
            borderColor: 'rgba(234, 179, 8, 0.5)', // yellow-500 with opacity
            borderWidth: 2,
            borderDash: [6, 6],
            label: {
              display: true,
              content: `Target: ${TARGET_GHG_INTENSITY.toFixed(2)} gCOe/MJ`,
              position: 'end' as const,
              backgroundColor: 'rgba(234, 179, 8, 0.8)',
              color: 'black',
              font: {
                size: 11
              }
            }
          }
        }
      }
    }
  };

  return (
    <div className="space-y-6 p-6">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700/50 bg-gray-800/50 backdrop-blur-sm">
          <thead className="bg-gradient-to-r from-blue-900/50 via-blue-800/50 to-blue-900/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Route ID</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Baseline GHG</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Comparison GHG</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Difference</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-blue-200 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700/30">
            {comparisons.map((comparison) => (
              <tr 
                key={comparison.routeId}
                className="transition-colors duration-200 hover:bg-blue-900/20 backdrop-blur-sm"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-300">
                  {comparison.routeId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                  {comparison.baselineGhgIntensity.toFixed(2)} gCOe/MJ
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={comparison.isCompliant ? 'text-green-400' : 'text-red-400'}>
                    {comparison.comparisonGhgIntensity.toFixed(2)} gCOe/MJ
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={comparison.percentDifference && comparison.percentDifference <= 0 ? 'text-green-400' : 'text-red-400'}>
                    {comparison.percentDifference && comparison.percentDifference > 0 ? '+' : ''}
                    {comparison.percentDifference?.toFixed(2)}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {comparison.isCompliant ? (
                    <span className="px-3 py-1 bg-green-900/30 text-green-300 text-xs rounded-full">
                       Compliant
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-red-900/30 text-red-300 text-xs rounded-full">
                       Non-Compliant
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* GHG Intensity Comparison Chart */}
      <div className="bg-gray-800/50 p-6 rounded-xl backdrop-blur-sm">
        <h3 className="text-lg font-medium text-blue-300 mb-4">GHG Intensity Comparison</h3>
        <div className="h-[400px]">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>
    </div>
  );
};
