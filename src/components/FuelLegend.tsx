const FUEL_LABELS: Record<string, string> = {
  wind: 'Wiatr',
  solar: 'Słońce',
  nuclear: 'Atom',
  hydro: 'Hydro',
  biomass: 'Biomasa',
  gas: 'Gaz',
  coal: 'Węgiel',
  imports: 'Import',
  other: 'Inne',
};

const FUEL_ORDER = ['wind', 'solar', 'nuclear', 'hydro', 'biomass', 'gas', 'coal', 'imports', 'other'];

function FuelLegend() {
  return (
    <div className="fuel-legend">
      {FUEL_ORDER.map((fuel) => (
        <div key={fuel} className="fuel-legend-item">
          <span className="fuel-legend-dot" style={{ backgroundColor: `var(--fuel-${fuel})` }} />
          <span>{FUEL_LABELS[fuel]}</span>
        </div>
      ))}
    </div>
  );
}

export default FuelLegend;