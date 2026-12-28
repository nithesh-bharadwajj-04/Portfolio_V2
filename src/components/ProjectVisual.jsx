export default function ProjectVisual({ project }) {
  return (
    <div className="project-card__preview">
      <div className="project-card__meta-top">
        <span className="project-card__index">{project.code}</span>
        <span className="project-card__cat">{project.category}</span>
      </div>

      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={`${project.title} preview`}
          className="project-card__img"
          loading="lazy"
        />
      ) : (
        <div className="project-card__diagram" aria-hidden="true">
          {/* 01 — LinguaAI: Rubric Scoring & LLM Pipeline */}
          {project.id === "lingua-ai" && (
            <div className="pv-lingua">
              <div className="diagram-flow">
                <span>Answer</span>
                <span className="flow-arrow">→</span>
                <span className="flow-node-active">Gemini API</span>
                <span className="flow-arrow">→</span>
                <span>JSON Rubric</span>
              </div>
              <div className="pv-bars">
                <span style={{ width: "88%" }} />
                <span style={{ width: "74%" }} />
                <span style={{ width: "92%" }} />
              </div>
            </div>
          )}

          {/* 02 — F1 Predictions: Actual vs Predicted Pace + MAE Badge */}
          {project.id === "f1-predictions" && (
            <div className="pv-chart-wrap">
              <svg viewBox="0 0 240 52" className="diagram-svg">
                <polyline
                  fill="none"
                  stroke="rgba(146, 155, 170, 0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                  points="4,40 48,31 92,34 138,18 184,21 236,11"
                />
                <polyline
                  fill="none"
                  stroke="#159BFF"
                  strokeWidth="2.2"
                  points="4,42 48,29 92,33 138,16 184,20 236,10"
                />
              </svg>
              <div className="pv-stat-row">
                <span>MAE: 0.3639s</span>
                <span>R²: 0.8333</span>
              </div>
            </div>
          )}

          {/* 03 — F1 Data Analytics Pipeline: Cloud Warehouse Architecture */}
          {project.id === "f1-analytics-pipeline" && (
            <div className="diagram-flow">
              <span className="flow-node">GCS Bucket</span>
              <span className="flow-arrow">→</span>
              <span className="flow-node-active">BigQuery SQL</span>
              <span className="flow-arrow">→</span>
              <span className="flow-node">Looker</span>
            </div>
          )}

          {/* 04 — NIFTY 50 Stock Return Predictor: Ensemble vs Baseline */}
          {project.id === "nifty-50-predictor" && (
            <div className="pv-chart-wrap">
              <svg viewBox="0 0 240 52" className="diagram-svg">
                <polygon
                  fill="rgba(21, 155, 255, 0.12)"
                  points="4,36 60,24 120,31 180,15 236,12 236,24 180,27 120,41 60,35 4,44"
                />
                <polyline
                  fill="none"
                  stroke="rgba(146, 155, 170, 0.5)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  points="4,39 60,30 120,35 180,22 236,19"
                />
                <polyline
                  fill="none"
                  stroke="#159BFF"
                  strokeWidth="2.2"
                  points="4,40 60,29 120,36 180,20 236,17"
                />
              </svg>
              <div className="pv-stat-row">
                <span>RF + Linear</span>
                <span>Out-of-Sample</span>
              </div>
            </div>
          )}

          {/* 05 — Monoposto Telemetry Analyser: Speed & Throttle Channels */}
          {project.id === "monoposto-telemetry" && (
            <div className="pv-chart-wrap">
              <svg viewBox="0 0 240 52" className="diagram-svg">
                <polyline
                  fill="none"
                  stroke="#159BFF"
                  strokeWidth="2.2"
                  points="4,44 36,12 76,12 102,38 138,14 182,14 206,40 236,18"
                />
                <polyline
                  fill="none"
                  stroke="rgba(102, 184, 255, 0.45)"
                  strokeWidth="1.5"
                  points="4,46 30,20 80,20 98,46 132,22 186,22 204,46 236,24"
                />
              </svg>
              <div className="pv-stat-row">
                <span>SPD / THR / BRK</span>
                <span>IndexedDB</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
