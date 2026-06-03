// apiNode.js — calls an external REST API endpoint

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com/endpoint');
  const [method, setMethod] = useState(data?.method || 'GET');

  const config = {
    title: 'API Call',
    accentColor: 'var(--accent-api)',
    inputs: [{ id: 'body', label: 'body' }],
    outputs: [
      { id: 'response', label: 'resp' },
      { id: 'error', label: 'error' },
    ],
    content: (
      <div className="node-field-group">
        <div className="node-field">
          <label className="node-label">Method</label>
          <select
            className="node-select"
            value={method}
            onChange={(e) => setMethod(e.target.value)}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
            <option value="PATCH">PATCH</option>
          </select>
        </div>
        <div className="node-field">
          <label className="node-label">URL</label>
          <input
            className="node-input node-input--mono"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://..."
          />
        </div>
      </div>
    ),
  };

  return <BaseNode id={id} config={config} />;
};
