// submit.js
// Part 4: sends pipeline to backend, shows result alert modal

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

function ResultModal({ result, onClose }) {
  const isDAG = result.is_dag;

  return (
    <div className="alert-overlay" onClick={onClose}>
      <div className="alert-modal" onClick={(e) => e.stopPropagation()}>
        <div className="alert-modal__icon">{isDAG ? '✅' : '⚠️'}</div>
        <h2 className="alert-modal__title">Pipeline Analysis</h2>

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
            <span
              className={`stat-card__value stat-card__value--${isDAG}`}
            >
              {isDAG ? 'Yes' : 'No'}
            </span>
            <span className="stat-card__label">Is DAG</span>
          </div>
        </div>

        <div
          className={`alert-modal__dag-badge alert-modal__dag-badge--${isDAG ? 'valid' : 'invalid'}`}
        >
          {isDAG ? (
            <>
              <span>✓</span>
              <span>This pipeline is a valid Directed Acyclic Graph — ready to run!</span>
            </>
          ) : (
            <>
              <span>✗</span>
              <span>This pipeline contains a cycle. Remove loops to make it a valid DAG.</span>
            </>
          )}
        </div>

        <button className="alert-modal__close" onClick={onClose}>
          Dismiss
        </button>
      </div>
    </div>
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
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to connect to backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-bar">
        <span className="submit-hint">
          {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
        </span>
        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading || nodes.length === 0}
        >
          {loading ? (
            <>
              <span className="submit-btn__spinner" />
              Analyzing…
            </>
          ) : (
            'Submit Pipeline'
          )}
        </button>
      </div>

      {error && (
        <div className="alert-overlay" onClick={() => setError(null)}>
          <div className="alert-modal" onClick={(e) => e.stopPropagation()}>
            <div className="alert-modal__icon">❌</div>
            <h2 className="alert-modal__title">Connection Error</h2>
            <div className="alert-modal__dag-badge alert-modal__dag-badge--invalid">
              <span>✗</span>
              <span>{error}</span>
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 16, textAlign: 'center' }}>
              Make sure the backend is running on <code style={{ color: 'var(--text-code)', fontFamily: 'var(--font-mono)' }}>localhost:8000</code>
            </p>
            <button className="alert-modal__close" onClick={() => setError(null)}>
              Dismiss
            </button>
          </div>
        </div>
      )}

      {result && <ResultModal result={result} onClose={() => setResult(null)} />}
    </>
  );
};
