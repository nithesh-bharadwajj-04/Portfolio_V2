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
          {project.id === "lingua-ai" && (
            <div className="diagram-flow">
              <span>Prompt</span>
              <span className="flow-arrow">→</span>
              <span className="flow-node-active">Gemini API</span>
              <span className="flow-arrow">→</span>
              <span>Rubric Score</span>
            </div>
          )}

          {project.id === "f1-predictions" && (
            <svg viewBox="0 0 220 44" className="diagram-svg">
              <polyline
                fill="none"
                stroke="#159BFF"
                strokeWidth="2"
                points="4,36 42,28 84,31 128,16 172,19 216,8"
              />
            </svg>
          )}

          {project.id === "f1-analytics-pipeline" && (
            <div className="diagram-flow">
              <span>GCS</span>
              <span className="flow-arrow">→</span>
              <span className="flow-node-active">BigQuery SQL</span>
              <span className="flow-arrow">→</span>
              <span>Looker</span>
            </div>
          )}

          {project.id === "nifty-50-predictor" && (
            <svg viewBox="0 0 220 44" className="diagram-svg">
              <polyline
                fill="none"
                stroke="rgba(146,155,170,0.45)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                points="4,30 56,24 110,27 164,17 216,14"
              />
              <polyline
                fill="none"
                stroke="#159BFF"
                strokeWidth="2"
                points="4,33 56,21 110,29 164,13 216,11"
              />
            </svg>
          )}

          {project.id === "monoposto-telemetry" && (
            <svg viewBox="0 0 220 44" className="diagram-svg">
              <polyline
                fill="none"
                stroke="#159BFF"
                strokeWidth="2"
                points="4,38 34,10 68,10 92,34 126,12 168,12 192,36 216,16"
              />
            </svg>
          )}
        </div>
      )}
    </div>
  );
}
