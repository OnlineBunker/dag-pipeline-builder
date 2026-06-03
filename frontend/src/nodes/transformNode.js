// transformNode.js — applies a transformation expression to data

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const TransformNode = ({ id, data }) => {
  const [expression, setExpression] = useState(data?.expression || 'input.toUpperCase()');

  const config = {
    title: 'Transform',
    accentColor: 'var(--accent-transform)',
    inputs: [{ id: 'input', label: 'in' }],
    outputs: [{ id: 'output', label: 'out' }],
    content: (
      <div className="node-field-group">
        <div className="node-field">
          <label className="node-label">Expression</label>
          <input
            className="node-input node-input--mono"
            type="text"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            placeholder="e.g. input.toUpperCase()"
          />
        </div>
        <p className="node-hint">Use <code>input</code> to reference incoming data.</p>
      </div>
    ),
  };

  return <BaseNode id={id} config={config} />;
};
