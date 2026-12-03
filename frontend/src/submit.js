// submit.js
// Sends pipeline graph to backend and renders DAG analysis dialog

import { useState, useEffect } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

function StatusIcon({ kind }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (kind === 'valid') {
    return (
      <svg {...common} className="alert-modal__svg alert-modal__svg--valid">
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.5 2.5 4.5-5" />
      </svg>
    );
  }
  if (kind === 'warn') {
    return (
      <svg {...common} className="alert-modal__svg alert-modal__svg--warn">
        <path d="M12 4L3.5 19h17L12 4z" />
        <path d="M12 10v4" />
        <circle cx="12" cy="16.5" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg {...common} className="alert-modal__svg alert-modal__svg--error">
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-6 6M9 9l6 6" />
    </svg>
  );
}

function ModalDialog({ titleId, title, iconKind, onClose, children }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="alert-overlay" onClick={onClose}>
      <div
        className="alert-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="alert-modal__icon">
          <StatusIcon kind={iconKind} />
        </div>
        <h2 id={titleId} className="alert-modal__title">{title}</h2>
        {children}
        <button type="button" className="alert-modal__close" onClick={onClose} autoFocus>
          Dismiss
        </button>
      </div>
    </div>
  );
}

function ResultModal({ result, onClose }) {
  const isDAG = result.is_dag;

  return (
    <ModalDialog
      titleId="pipeline-analysis-title"
      title="Pipeline Analysis"
      iconKind={isDAG ? 'valid' : 'warn'}
      onClose={onClose}
    >
      <div className="alert-modal__stats">
        <div className="stat-card">
          <span className="stat-card__value">{result.num_nodes}</span>
          <span className="stat-card__label">Nodes</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__value">{result.num_edges}</span>
          <span className="stat-card__label">Edges</span>
        </div>
        <div className="stat-card">
          <span className={`stat-card__value stat-card__value--${isDAG}`}>
            {isDAG ? 'Yes' : 'No'}
          </span>
          <span className="stat-card__label">Valid DAG</span>
        </div>
      </div>

      <div
        className={`alert-modal__dag-badge alert-modal__dag-badge--${isDAG ? 'valid' : 'invalid'}`}
      >
        <span aria-hidden="true">{isDAG ? '✓' : '✗'}</span>
        <span>
          {isDAG
            ? 'This pipeline forms a valid Directed Acyclic Graph.'
            : 'This pipeline contains a cycle. Remove loops to form a valid DAG.'}
        </span>
      </div>
    </ModalDialog>
  );
}

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'Could not reach the pipeline parser.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <footer className="submit-bar">
        <span className="submit-hint">
          {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
        </span>
        <button
          type="button"
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading || nodes.length === 0}
        >
          {loading ? (
            <>
              <span className="submit-btn__spinner" aria-hidden="true" />
              Analyzing…
            </>
          ) : (
            'Validate Pipeline'
          )}
        </button>
      </footer>

      {error && (
        <ModalDialog
          titleId="pipeline-error-title"
          title="Connection Error"
          iconKind="error"
          onClose={() => setError(null)}
        >
          <div className="alert-modal__dag-badge alert-modal__dag-badge--invalid">
            <span aria-hidden="true">✗</span>
            <span>{error}</span>
          </div>
          <p className="alert-modal__help">
            Start the FastAPI server on <code>localhost:8000</code> and try again.
          </p>
        </ModalDialog>
      )}

      {result && <ResultModal result={result} onClose={() => setResult(null)} />}
    </>
  );
};
