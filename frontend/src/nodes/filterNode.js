// filterNode.js — filters data based on a condition expression

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'value > 0');
  const [mode, setMode] = useState(data?.mode || 'include');

  const config = {
    title: 'Filter',
    accentColor: 'var(--accent-filter)',
    inputs: [{ id: 'data', label: 'data' }],
    outputs: [
      { id: 'matched', label: 'match' },
      { id: 'unmatched', label: 'no match' },
    ],
    content: (
      <div className="node-field-group">
        <div className="node-field">
          <label className="node-label">Condition</label>
          <input
            className="node-input node-input--mono"
            type="text"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            placeholder="e.g. value > 0"
          />
        </div>
        <div className="node-field">
          <label className="node-label">Mode</label>
          <select
            className="node-select"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            <option value="include">Include matching</option>
            <option value="exclude">Exclude matching</option>
          </select>
        </div>
      </div>
    ),
  };

  return <BaseNode id={id} config={config} />;
};
