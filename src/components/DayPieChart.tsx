import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import type { DailyEnergyMix } from '../types/energy';
import { formatDayLabel } from '../utils/formatting';

const FUEL_COLORS: Record<string, string> = {
  wind: 'var(--fuel-wind)',
  solar: 'var(--fuel-solar)',
  nuclear: 'var(--fuel-nuclear)',
  hydro: 'var(--fuel-hydro)',
  biomass: 'var(--fuel-biomass)',
  gas: 'var(--fuel-gas)',
  coal: 'var(--fuel-coal)',
  imports: 'var(--fuel-imports)',
  other: 'var(--fuel-other)',
};

interface DayPieChartProps {
  dayMix: DailyEnergyMix;
}


function DayPieChart({ dayMix }: DayPieChartProps) {
  const chartData = dayMix.fuelShares
    .filter((share) => share.averagePercentage > 0) // Pomijam paliwa o zerowym udziale (np. coal), żeby uniknąć niewidocznych wycinków na wykresie kołowym.
    .map((share) => ({
      name: share.fuel,
      value: share.averagePercentage,
    }));

  return (
    <div className="day-pie-chart">
      <h3>{formatDayLabel(dayMix.date)}</h3>
      <div className="clean-energy-badge">
        {dayMix.cleanEnergyPercentage.toFixed(1)}% czystej energii
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
          >
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={FUEL_COLORS[entry.name] ?? '#9CA3AF'} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${Number(value).toFixed(1)}%`, name]}
            contentStyle={{ backgroundColor: '#131B2E', border: '1px solid #223049' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DayPieChart;