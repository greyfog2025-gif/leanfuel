interface WaterControlsProps {
  onAdd: (delta: number) => void;
}

export function WaterControls({ onAdd }: WaterControlsProps) {
  return (
    <section className="card">
      <div className="section-title" style={{ marginTop: 0 }}>
        <h2>Water</h2>
        <span className="label">Quick log</span>
      </div>
      <div className="water-row">
        <button type="button" className="btn btn-secondary" onClick={() => onAdd(0.25)}>
          +250 ml
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => onAdd(0.5)}>
          +500 ml
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => onAdd(-0.25)}>
          Undo
        </button>
      </div>
    </section>
  );
}
