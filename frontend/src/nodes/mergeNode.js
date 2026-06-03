// mergeNode.js — merges two data streams into one

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const MergeNode = ({ id, data }) => {
  const [strategy, setStrategy] = useState(data?.strategy || 'concat');

  const config = {
    title: 'Merge',
    accentColor: 'var(--accent-merge)',
    inputs: [
      { id: 'streamA', label: 'A' },
      { id: 'streamB', label: 'B' },
    ],
    outputs: [{ id: 'merged', label: 'merged' }],
    content: (
      <div className="node-field-group">
        <div className="node-field">
          <label className="node-label">Strategy</label>
          <select
            className="node-select"
            value={strategy}
            onChange={(e) => setStrategy(e.target.value)}
          >
            <option value="concat">Concatenate</option>
            <option value="zip">Zip</option>
            <option value="interleave">Interleave</option>
            <option value="override">Override (B wins)</option>
          </select>
        </div>
        <p className="node-hint">Combines streams A and B into a single output.</p>
      </div>
    ),
  };

  return <BaseNode id={id} config={config} />;
};
