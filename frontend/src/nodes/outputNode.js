// outputNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  const config = {
    title: 'Output',
    accentColor: 'var(--accent-output)',
    inputs: [{ id: 'value', label: 'val' }],
    outputs: [],
    content: (
      <div className="node-field-group">
        <div className="node-field">
          <label className="node-label">Name</label>
          <input
            className="node-input"
            type="text"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
          />
        </div>
        <div className="node-field">
          <label className="node-label">Type</label>
          <select
            className="node-select"
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </select>
        </div>
      </div>
    ),
  };

  return <BaseNode id={id} config={config} />;
};
