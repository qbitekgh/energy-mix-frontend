import DayPieChart from './DayPieChart';
import FuelLegend from './FuelLegend';
import type { EnergyMixResponse } from '../types/energy';

interface EnergyMixChartsProps {
  data: EnergyMixResponse;
}

function EnergyMixCharts({ data }: EnergyMixChartsProps) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Miks energetyczny</h2>
        <p className="panel-description">
          Skąd bierze się prąd w sieci UK dziś, jutro i pojutrze — im wyższy udział czystej energii,
          tym mniejszy ślad węglowy ładowania w danym dniu.
        </p>
      </div>
      <div className="charts-grid">
        {data.days.map((dayMix) => (
          <DayPieChart key={dayMix.date} dayMix={dayMix} />
        ))}
      </div>
      <FuelLegend />
    </section>
  );
}

export default EnergyMixCharts;