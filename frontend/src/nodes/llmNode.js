// llmNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'gpt-4o');

  const config = {
    title: 'LLM',
    accentColor: 'var(--accent-llm)',
    inputs: [
      { id: 'system', label: 'system' },
      { id: 'prompt', label: 'prompt' },
    ],
    outputs: [{ id: 'response', label: 'response' }],
    content: (
      <div className="node-field-group">
        <div className="node-field">
          <label className="node-label">Model</label>
          <select
            className="node-select"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          >
            <option value="gpt-4o">GPT-4o</option>
            <option value="gpt-4-turbo">GPT-4 Turbo</option>
            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
            <option value="claude-3-opus">Claude 3 Opus</option>
            <option value="claude-3-sonnet">Claude 3 Sonnet</option>
          </select>
        </div>
        <p className="node-hint">Connects system prompt + user prompt → response</p>
      </div>
    ),
  };

  return <BaseNode id={id} config={config} />;
};
